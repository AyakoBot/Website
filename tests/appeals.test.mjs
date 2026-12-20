import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submission, submissionResult, casePaths } from '../src/lib/appeals.ts';

const draftRevision = 'ab'.repeat(32);

function form(fields) {
	const data = new FormData();
	data.set('revision', '123456789abc');
	data.set('draftRevision', draftRevision);
	for (const [key, value] of fields) data.append(key, value);
	return data;
}

test('retains decimal precision, string IDs and all selected options', () => {
	assert.deepEqual(
		submission(
			form([
				['number:0009', '12345678901234567890.500'],
				['short:id', 'Greetings'],
				['paragraph:a', 'Line 1\nLine 2'],
				['boolean:b', ''],
				['boolean:b', 'true'],
				['single:c', 'one'],
				['multi:d', ''],
				['multi:d', 'one'],
				['multi:d', 'two'],
			]),
		),
		{
			revision: '123456789abc',
			draftRevision,
			answers: {
				'0009': '12345678901234567890.500',
				id: 'Greetings',
				a: 'Line 1\nLine 2',
				b: true,
				c: 'one',
				d: ['one', 'two'],
			},
		},
	);
});

test('distinguishes unchecked switches and unanswered optional questions', () => {
	assert.deepEqual(
		submission(
			form([
				['boolean:b', ''],
				['multi:m', ''],
				['single:s', ''],
				['short:q', '   '],
			]),
		).answers,
		{ b: false, m: null, s: null, q: null },
	);
});

test('rejects malformed or ambiguous submissions', () => {
	assert.equal(submission(new FormData()), null);
	for (const fields of [
		[['revision', '123456789abc']],
		[['user', 'x']],
		[['text:id', 'x']],
		[
			['short:x', 'a'],
			['single:x', 'b'],
		],
		[
			['short:x', 'a'],
			['short:x', 'b'],
		],
		[['boolean:b', 'false']],
		[
			['multi:m', ''],
			['multi:m', 'x'],
			['multi:m', 'x'],
		],
	])
		assert.equal(submission(form(fields)), null);
});

test('scopes questions to the case and every case request to the guild', () => {
	assert.deepEqual(casePaths('123', 'abc09'), {
		detail: '/punishments/abc09?guildId=123',
		submit: '/punishments/abc09/appeal?guildId=123',
		status: '/punishments/abc09/status?guildId=123',
		questions: '/guilds/123/settings/appeal-questions?punishmentId=abc09',
	});
	assert.match(casePaths('123', '1234567890123').detail, /1234567890123/);
	assert.equal(casePaths('123', '..'), null);
	assert.equal(casePaths('123?other', 'abc'), null);
});

test('only successful or already submitted cases go straight to status', () => {
	assert.equal(submissionResult(201), 'status');
	assert.equal(submissionResult(409, 'submitted'), 'status');
	assert.equal(submissionResult(409, 'stale'), 'reload');
	assert.equal(submissionResult(409), 'reload');
	assert.equal(submissionResult(400), 'invalid');
	assert.equal(submissionResult(500), 'retry');
});

test('requires a separate unambiguous draft revision before submitting', () => {
	const missing = form([]);
	missing.delete('draftRevision');
	assert.equal(submission(missing), null);
	for (const invalid of ['a'.repeat(63), 'F'.repeat(64), '0'.repeat(65), 'x'.repeat(64)]) {
		const data = form([]);
		data.set('draftRevision', invalid);
		assert.equal(submission(data), null);
	}
	assert.equal(submission(form([['draftRevision', draftRevision]])), null);
	assert.equal(submission(form([])).draftRevision, draftRevision);
});

test('distinguishes a newer draft from changed questions or a transient error', () => {
	assert.equal(submissionResult(409, 'draftChanged'), 'draftChanged');
	assert.equal(submissionResult(409, 'stale'), 'reload');
	assert.equal(submissionResult(503), 'retry');
});
