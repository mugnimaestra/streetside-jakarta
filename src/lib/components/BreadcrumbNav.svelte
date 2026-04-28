<script lang="ts">
	type Item = { name: string; href?: string };
	type Props = {
		items: Item[];
		class?: string;
	};
	let { items, class: klass = '' }: Props = $props();
</script>

<nav aria-label="Breadcrumb" class={klass}>
	<ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
		{#each items as item, i (i)}
			{@const isLast = i === items.length - 1}
			<li class="flex items-center gap-x-2">
				{#if isLast || !item.href}
					<span class="kicker text-ink" aria-current={isLast ? 'page' : undefined}>
						{item.name}
					</span>
				{:else}
					<a
						href={item.href}
						class="kicker text-ink-faded hover:text-vermilion transition-colors"
					>
						{item.name}
					</a>
				{/if}
				{#if !isLast}
					<span class="kicker text-ink-faded" aria-hidden="true">›</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
