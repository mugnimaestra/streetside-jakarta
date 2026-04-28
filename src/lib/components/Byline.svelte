<script lang="ts">
	type Props = {
		children?: import('svelte').Snippet;
		class?: string;
		author?: string;
		date?: string;
	};
	let {
		children,
		class: klass = '',
		author,
		date
	}: Props = $props();

	function formatDate(iso: string): string {
		const d = new Date(iso);
		if (Number.isNaN(d.getTime())) return iso;
		return new Intl.DateTimeFormat('en-GB', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			timeZone: 'Asia/Jakarta'
		}).format(d);
	}

	const hasStructured = !!(author || date);
	const resolvedAuthor = author ?? 'Mugni Hadi';
	const formattedDate = date ? formatDate(date) : '';
</script>

<span class="byline {klass}">
	{#if children}
		{@render children()}
	{:else if hasStructured}
		{#if author}
			By <a
				href="https://mugnimaestra.dev"
				rel="author"
				data-author-id="https://streetside.mugnimaestra.dev/#person-mugnihadi"
				class="underline-offset-2 hover:underline">{resolvedAuthor}</a
			>{#if formattedDate} · {formattedDate}{/if}
		{:else}
			Streetside Editorial{#if formattedDate} · {formattedDate}{/if}
		{/if}
	{/if}
</span>
