<script lang="ts">
	type Props = {
		kind?: 'thin' | 'thick';
		class?: string;
	};
	let { kind = 'thin', class: klass = 'my-6' }: Props = $props();
</script>

<hr class="{kind === 'thick' ? 'rule-thick' : 'rule'} {klass}" />
