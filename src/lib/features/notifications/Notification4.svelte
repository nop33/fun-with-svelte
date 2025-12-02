<script lang="ts">
	import type { Notification } from './notification'

	const { onremove, notification }: { notification: Notification; onremove: (id: string) => void } = $props()
	const { id, title, body, date } = $derived(notification)

	const dateObj = $derived(new Date(date))
</script>

<h2 class="text-lg font-bold">{title}</h2>
<p class="text-sm text-gray-500">{body}</p>
<time datetime={dateObj.toISOString()} class="text-xs text-gray-500">{dateObj.toLocaleString()}</time>
<button class="text-xs text-red-500 cursor-pointer" onclick={() => onremove(id)}>❌</button>
