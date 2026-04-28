<script lang="ts">
	type Props = { class?: string };
	let { class: klass = '' }: Props = $props();
</script>

<span class="kicker text-[--vermilion] inline-flex items-center gap-1.5 {klass}">
	<span class="live-dot"></span>
	LIVE
</span>
