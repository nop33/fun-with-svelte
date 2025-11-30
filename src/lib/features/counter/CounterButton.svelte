<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	let { children, ...props }: HTMLButtonAttributes = $props();
</script>

<button class="px-4 py-2 rounded-md cursor-pointer border-2 border-gray-300 hover:border-gray-400" {...props}>
	{@render children?.()}
</button>
