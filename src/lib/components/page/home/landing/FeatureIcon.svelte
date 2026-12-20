<script lang="ts">
	const {
		name,
		size = 34,
	}: {
		name:
			| 'moderation'
			| 'security'
			| 'leveling'
			| 'roles'
			| 'logging'
			| 'welcome'
			| 'giveaways'
			| 'suggestions'
			| 'economy'
			| 'roleplay'
			| 'utility'
			| 'power'
			| 'ticket'
			| 'relay'
			| 'lens'
			| 'greeting'
			| 'confession'
			| 'reminder'
			| 'afk'
			| 'bump'
			| 'gate'
			| 'greenhouse';
		size?: number;
	} = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 32 32"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'moderation'}
		<!-- shield with a leaf vein -->
		<path d="M16 3.5 L26.5 7.5 V16 C26.5 22 22 26.5 16 28.5 C10 26.5 5.5 22 5.5 16 V7.5 Z" />
		<path d="M16 10 V23" stroke-width="1.3" />
		<path d="M16 14 C13.5 13.5 12 12 11.5 10" stroke-width="1.3" />
		<path d="M16 18 C18.5 17.5 20 16 20.5 14" stroke-width="1.3" />
	{:else if name === 'security'}
		<!-- padlock budding a sprout -->
		<rect x="8.5" y="14" width="15" height="12.5" rx="2.5" />
		<path d="M11.5 14 V10.5 a4.5 4.5 0 0 1 9 0 V14" />
		<path d="M16 19 V23" stroke-width="1.4" />
		<path d="M16 20.5 C14.5 20 13.7 19 13.5 17.8 C15 18.1 15.8 19.2 16 20.5 Z" stroke-width="1.2" />
	{:else if name === 'leveling'}
		<!-- vine climbing ascending trellis -->
		<path d="M6 27 V21" />
		<path d="M12.5 27 V16" />
		<path d="M19 27 V11.5" />
		<path d="M25.5 27 V7" />
		<path d="M5 27 C12 25 20 18 25.5 8.5" stroke-width="1.3" />
		<path d="M25.5 8.5 C26.8 7.2 27.2 5.8 27 4.5 C25.5 5 24.6 6.3 24.5 8" stroke-width="1.3" />
	{:else if name === 'roles'}
		<!-- plant label tag with stem -->
		<path d="M5.5 13 L13.5 5.5 H26 V18 L18 25.5 L5.5 13 Z" />
		<circle cx="21.5" cy="10.5" r="1.8" stroke-width="1.4" />
		<path d="M10 18.5 C12 20.5 14 22.5 15.5 24" stroke-width="1.2" />
	{:else if name === 'logging'}
		<!-- open field ledger -->
		<path
			d="M5.5 7.5 C9.5 5.5 13.5 6.5 16 8.5 C18.5 6.5 22.5 5.5 26.5 7.5 V24.5 C22.5 22.5 18.5 23.5 16 25.5 C13.5 23.5 9.5 22.5 5.5 24.5 Z"
		/>
		<path d="M16 8.5 V25.5" stroke-width="1.3" />
		<path d="M9 12 H13" stroke-width="1.2" />
		<path d="M9 15.5 H13" stroke-width="1.2" />
		<path d="M19 12 H23" stroke-width="1.2" />
	{:else if name === 'welcome'}
		<!-- garden gate arch with bloom -->
		<path d="M7 27 V14 a9 9 0 0 1 18 0 V27" />
		<path d="M7 20 H25" stroke-width="1.3" />
		<path d="M16 27 V20" stroke-width="1.3" />
		<circle cx="16" cy="11" r="2.4" stroke-width="1.4" />
		<circle cx="16" cy="7.2" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="19.6" cy="9.8" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="12.4" cy="9.8" r="0.7" fill="currentColor" stroke="none" />
	{:else if name === 'giveaways'}
		<!-- wrapped seed parcel -->
		<rect x="7" y="13" width="18" height="13.5" rx="1.5" />
		<path d="M5.5 9.5 H26.5 V13 H5.5 Z" />
		<path d="M16 9.5 V26.5" stroke-width="1.3" />
		<path d="M16 9 C12.5 8.5 11 6.5 11.5 4.5 C14 4.8 15.6 6.6 16 9 Z" stroke-width="1.3" />
		<path d="M16 9 C19.5 8.5 21 6.5 20.5 4.5 C18 4.8 16.4 6.6 16 9 Z" stroke-width="1.3" />
	{:else if name === 'suggestions'}
		<!-- tulip-bulb lamp -->
		<path
			d="M16 4.5 a7.5 7.5 0 0 1 7.5 7.5 c0 3.2 -2.1 4.9 -3.2 7 H11.7 c-1.1 -2.1 -3.2 -3.8 -3.2 -7 A7.5 7.5 0 0 1 16 4.5 Z"
		/>
		<path d="M13 23 H19" stroke-width="1.4" />
		<path d="M14 26.5 H18" stroke-width="1.4" />
		<path d="M16 19 V13" stroke-width="1.2" />
		<path d="M16 14.5 C14.5 14 13.8 12.8 13.8 11.5 C15.2 12 16 13 16 14.5 Z" stroke-width="1.2" />
		<path d="M16 14.5 C17.5 14 18.2 12.8 18.2 11.5 C16.8 12 16 13 16 14.5 Z" stroke-width="1.2" />
	{:else if name === 'economy'}
		<!-- coin minted with a bloom -->
		<circle cx="16" cy="16" r="11.5" />
		<circle cx="16" cy="16" r="8.5" stroke-width="1" opacity="0.5" />
		<circle cx="16" cy="16" r="2.2" stroke-width="1.4" />
		<path d="M16 13.8 V10.5" stroke-width="1.3" />
		<path d="M18.1 14.9 L20.4 12.6" stroke-width="1.3" />
		<path d="M18.1 17.1 L20.4 19.4" stroke-width="1.3" />
		<path d="M16 18.2 V21.5" stroke-width="1.3" />
		<path d="M13.9 17.1 L11.6 19.4" stroke-width="1.3" />
		<path d="M13.9 14.9 L11.6 12.6" stroke-width="1.3" />
	{:else if name === 'roleplay'}
		<!-- heart with a sparkle -->
		<path
			d="M16 26.5 C 9.5 21.5 5.5 17.5 5.5 12.4 A 5.6 5.6 0 0 1 16 9.4 A 5.6 5.6 0 0 1 26.5 12.4 C 26.5 15.2 25.3 17.6 23.2 19.9"
		/>
		<path d="M16 26.5 C 17.6 25.3 19.1 24.1 20.4 22.9" stroke-width="1.4" />
		<path d="M25 4 V9" stroke-width="1.4" />
		<path d="M22.5 6.5 H27.5" stroke-width="1.4" />
		<circle cx="13" cy="14" r="0.8" fill="currentColor" stroke="none" />
	{:else if name === 'utility'}
		<!-- compass rose flower -->
		<circle cx="16" cy="16" r="11" />
		<path d="M16 6.5 V9" stroke-width="1.2" />
		<path d="M16 23 V25.5" stroke-width="1.2" />
		<path d="M6.5 16 H9" stroke-width="1.2" />
		<path d="M23 16 H25.5" stroke-width="1.2" />
		<path d="M19.5 11 L17.4 16.6 L12.5 21 L14.6 15.4 Z" stroke-width="1.5" />
		<circle cx="16" cy="16" r="1.1" fill="currentColor" stroke="none" />
	{:else if name === 'power'}
		<!-- key sprouting a leaf: your own bot, your own garden -->
		<circle cx="10" cy="11" r="4.8" />
		<circle cx="10" cy="11" r="1.4" stroke-width="1.3" />
		<path d="M13.5 14.5 L24.5 25.5" />
		<path d="M21 22 L18.8 24.2" stroke-width="1.5" />
		<path d="M24.5 25.5 L22.8 27.2" stroke-width="1.5" />
		<path
			d="M18 16 C 20 13.2 23.2 12 26.3 12.6 C 25.3 15.6 22.4 17.4 18.8 16.8 Z"
			stroke-width="1.4"
		/>
		<path d="M19 16.2 C 21 15 23 14 25 13.5" stroke-width="0.8" opacity="0.55" />
	{:else if name === 'ticket'}
		<!-- herbarium specimen tag: torn perforation, punched hole, tendril string with leaf -->
		<path d="M10.7 8.6 L25.6 9.3 L26.2 25.8 L11.2 26.6" />
		<path
			d="M10.6 9.6 L10.2 11.6 M10.9 13.4 L10.4 15.5 M10.3 17.3 L10.8 19.3 M10.6 21.1 L10.3 23.2 M10.9 24.8 L11.1 26.3"
			stroke-width="1.5"
		/>
		<circle cx="14.8" cy="12.3" r="1.6" stroke-width="1.5" />
		<path
			d="M13.7 11.2 C12.2 8.6 10 6.9 7.3 6.6 C5.1 6.4 4.3 8.1 5.5 9.3 C6.7 10.4 8.3 9.6 7.9 8"
			stroke-width="1.5"
		/>
		<path d="M14.6 10.9 C13.4 8.9 11.6 7.4 9.4 6.8" stroke-width="0.8" opacity="0.55" />
		<path d="M10.8 7.4 C11 5.7 12.4 4.7 14.2 4.9 C13.9 6.7 12.6 7.7 10.8 7.4 Z" stroke-width="1.3" />
		<path d="M13.8 17.6 L23 17.3 M13.8 21.3 L20.6 21.1" stroke-width="1.2" />
	{:else if name === 'relay'}
		<!-- two-way relay: opposed envelopes grafted onto one vine, a leaf on each half -->
		<rect x="3.5" y="4.5" width="10" height="7" rx="1" />
		<path d="M3.9 5.1 L8.7 8.4 L13.1 5.1" stroke-width="1.3" />
		<rect x="18.5" y="20.5" width="10" height="7" rx="1" />
		<path d="M18.9 26.9 L23.3 23.7 L28.1 26.9" stroke-width="1.3" />
		<path d="M11.8 11.9 C13.5 15.5 18.6 16.5 20.3 20.1" stroke-width="1.5" />
		<path
			d="M14.1 14.6 C15.2 12.8 17.2 12 19.3 12.4 C18.6 14.3 16.6 15.3 14.5 14.9 Z"
			stroke-width="1.3"
		/>
		<path
			d="M18 17.5 C16.8 19.2 14.8 20 12.8 19.6 C13.5 17.7 15.4 16.7 17.6 17.1 Z"
			stroke-width="1.3"
		/>
		<path d="M14.6 14.3 C16 13.5 17.4 13 18.8 12.8" stroke-width="0.8" opacity="0.55" />
	{:else if name === 'lens'}
		<!-- botanist's hand loupe: turned wooden handle, crosshair, leaf specimen under glass -->
		<circle cx="13" cy="12.5" r="8" />
		<path
			d="M17.9 19.6 C 20.2 22.4 23 24.7 25.5 26.9 C 26.9 27.5 27.8 26.3 27.1 25.1 C 24.8 22.6 22.4 20.2 20.1 17.4"
		/>
		<path d="M17.9 19.6 L20.1 17.4" stroke-width="1.5" />
		<path
			d="M8.8 15.2 C 8.5 12.5 10.1 10.3 12.9 9.6 C 13.3 12.3 11.7 14.5 8.8 15.2 Z"
			stroke-width="1.4"
		/>
		<path d="M9.5 14.4 C 10.5 12.9 11.5 11.4 12.5 10.2" stroke-width="0.8" opacity="0.55" />
		<path d="M7.4 12.9 C 11 12.4 15 12.4 18.6 12.9" stroke-width="0.8" opacity="0.55" />
		<path d="M13.3 6.6 C 12.8 10.5 12.8 14.5 13.3 18.4" stroke-width="0.8" opacity="0.55" />
	{:else if name === 'greeting'}
		<!-- open envelope, a single sprig escaping the flap and breaking the top silhouette -->
		<path d="M4.8 13.6 L27.2 13.1 L27.6 26.6 L5.2 27.1 Z" />
		<path d="M5.4 14 L16.1 20.8 L26.8 13.5" stroke-width="1.3" />
		<circle cx="16.1" cy="21.6" r="0.7" fill="currentColor" stroke="none" />
		<path d="M15.9 13.4 C15.7 10.8 16.3 8.1 17.6 5.7" stroke-width="1.5" />
		<path
			d="M15.9 10.2 C14.6 9.5 13.1 9.7 12 10.8 C13.1 11.9 14.7 11.7 15.9 10.2 Z"
			stroke-width="1.3"
		/>
		<path d="M16.3 8.1 C17.4 7.1 18.9 6.9 20.2 7.6 C19.5 9 17.9 9.3 16.3 8.1 Z" stroke-width="1.3" />
		<path d="M17.4 6 C16.9 4.8 17.3 3.6 18.4 3.1 C19.3 4.1 19.1 5.3 17.4 6 Z" stroke-width="1.3" />
		<path d="M15.2 10.2 C14.3 10.1 13.4 10.3 12.7 10.7" stroke-width="0.8" opacity="0.55" />
	{:else if name === 'confession'}
		<!-- closed locket on its chain: a pressed bloom engraved on the lid, whatever is inside stays inside -->
		<path
			d="M14.6 7.6 C12.6 6.2 10.6 5 8.4 4.1 M17.4 7.6 C19.4 6.2 21.4 5 23.6 4.1 M14.4 8.7 A1.6 1.6 0 1 0 17.6 8.7 A1.6 1.6 0 1 0 14.4 8.7"
			stroke-width="1.4"
		/>
		<path
			d="M16 10.4 C20.3 10.3 23.7 14 23.6 18.5 C23.5 23 20.1 26.7 15.9 26.7 C11.7 26.7 8.3 23 8.4 18.4 C8.5 13.9 11.7 10.5 16 10.4 Z"
		/>
		<circle cx="15.9" cy="18.5" r="2" stroke-width="1.4" />
		<circle cx="15.9" cy="14.6" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="19.6" cy="17.3" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="18.3" cy="21.7" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="13.5" cy="21.6" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="12.2" cy="17.3" r="0.7" fill="currentColor" stroke="none" />
	{:else if name === 'reminder'}
		<!-- seed hourglass: the top bulb drains seed by seed, and a sprout is already up in the lower bulb -->
		<path d="M8.6 4.6 H23.4 M8.8 27.4 H23.2" />
		<path
			d="M10.4 5 C10.2 10.6 15.2 13.2 15.2 16 C15.2 18.8 10.2 21.4 10.4 27 M21.6 5 C21.8 10.6 16.8 13.2 16.8 16 C16.8 18.8 21.8 21.4 21.6 27"
		/>
		<path d="M13.4 12.5 C14.5 13.9 17.5 13.9 18.6 12.5" stroke-width="1.2" />
		<circle cx="15.9" cy="18.1" r="0.65" fill="currentColor" stroke="none" />
		<circle cx="16.1" cy="20" r="0.65" fill="currentColor" stroke="none" />
		<circle cx="16" cy="21.9" r="0.65" fill="currentColor" stroke="none" />
		<path d="M16 27.1 V24.1" stroke-width="1.4" />
		<path
			d="M16 25.1 C14.6 25 13.6 24.1 13.5 22.7 C14.9 22.9 15.9 23.8 16 25.1 Z M16 25.1 C17.4 25 18.4 24.1 18.5 22.7 C17.1 22.9 16.1 23.8 16 25.1 Z"
			stroke-width="1.2"
		/>
	{:else if name === 'afk'}
		<!-- empty garden bench: nobody on the seat, only a leaf that fell while they were away -->
		<path d="M8.3 18.4 L8.1 8.7 C13.2 7.6 18.8 7.7 23.9 8.5 L23.7 18.4" />
		<path d="M4.6 18.6 L27.4 18.2 L27.2 21.4 L4.8 21.8 Z" />
		<path d="M8.4 21.7 L7.6 27.4 M23.6 21.3 L24.4 27.2" />
		<path
			d="M11.2 18.3 C11.8 14.6 15.4 12.4 21 12.8 C20.4 16.6 16.6 18.9 11.2 18.3 Z"
			stroke-width="1.3"
		/>
		<path d="M12 18 C14.8 16 17.6 14.4 20.2 13.3" stroke-width="0.8" opacity="0.55" />
	{:else if name === 'bump'}
		<!-- shoot heaving through the crust: soil cracks open, clods fly, two leaves make an arrowhead pointing up -->
		<path d="M4.6 25.4 C7 22.9 10.3 21.5 13.3 21.3 M18.7 21.3 C21.7 21.5 25 22.9 27.4 25.4" />
		<path d="M16 27.2 C16.3 22.4 15.7 16.2 16 9.9" />
		<path
			d="M16 9.9 C13.7 9.3 11.9 11.5 11.7 15.1 C14.4 15 15.9 12.9 16 9.9 Z M16 9.9 C18.4 9.2 20.3 11.4 20.5 15 C17.7 14.9 16.2 12.8 16 9.9 Z"
			stroke-width="1.3"
		/>
		<path d="M15.3 10.7 C14.4 11.9 13.4 13.2 12.6 14.6" stroke-width="0.8" opacity="0.55" />
		<circle cx="12.3" cy="18.8" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="19.9" cy="18.2" r="0.7" fill="currentColor" stroke="none" />
		<circle cx="9.6" cy="20" r="0.55" fill="currentColor" stroke="none" />
	{:else if name === 'gate'}
		<!-- garden gate between two posts: the rails bow a little, the pales stand on them, a sprig grows up the latch post -->
		<path d="M6.3 27.4 L6.6 8.2 M25.7 27.4 L25.4 8.2" />
		<path d="M6.6 12 C12.8 10.8 19.2 10.8 25.4 12 M6.5 22.2 C12.8 21.4 19.2 21.4 25.5 22.2" />
		<path d="M11.4 11.3 V21.6 M16 11 V21.5 M20.6 11.3 V21.6" stroke-width="1.3" />
		<path d="M23.2 15.6 H25.6" stroke-width="1.4" />
		<path d="M25.5 8.2 C24.1 7.1 24 5.6 24.9 4.4 C26.2 5.3 26.5 6.8 25.5 8.2 Z" stroke-width="1.2" />
		<path d="M4.6 27.5 C11.8 26.9 20.2 26.9 27.4 27.5" stroke-width="1.3" />
	{:else if name === 'greenhouse'}
		<!-- small glasshouse: pitched roof, one glazing bar, a seedling pushed on faster under the glass -->
		<path d="M6.4 27.2 L6.2 13.6 L16.1 5.4 L25.8 13.4 L25.6 27.2" />
		<path d="M6.2 13.6 C12.8 13 19.2 13 25.8 13.4 M16.1 5.4 V13.2" stroke-width="1.3" />
		<path d="M16 27.2 V18.6" stroke-width="1.4" />
		<path
			d="M16 22.4 C14 22.1 12.7 20.7 12.5 18.8 C14.5 19 15.8 20.4 16 22.4 Z M16 20.6 C18 20.3 19.3 18.9 19.5 17 C17.5 17.2 16.2 18.6 16 20.6 Z"
			stroke-width="1.2"
		/>
		<path d="M4.6 27.5 C11.8 26.9 20.2 26.9 27.4 27.5" stroke-width="1.3" />
	{/if}
</svg>
