<script lang="ts">
	type Props = {
		children?: import('svelte').Snippet;
		class?: string;
	};
	let { children, class: klass = '' }: Props = $props();
</script>

<span class="kicker {klass}">
	{#if children}{@render children()}{/if}
</span>
