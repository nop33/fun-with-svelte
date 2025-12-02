<script lang="ts">
	import type { Notification } from './notification'

	const { onremove, notification }: { notification: Notification; onremove: (id: string) => void } = $props()
</script>

<h2 class="text-lg font-bold">{notification.title}</h2>
<p class="text-sm text-gray-500">{notification.body}</p>
<time datetime={new Date(notification.date).toISOString()} class="text-xs text-gray-500"
	>{new Date(notification.date).toLocaleString()}</time
>
<button class="text-xs text-red-500 cursor-pointer" onclick={() => onremove(notification.id)}>❌</button>
