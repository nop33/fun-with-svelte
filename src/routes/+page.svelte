<script>
	import Counter from '$lib/features/counter/Counter.svelte'
	import Notifications from '$lib/features/notifications/Notifications.svelte'
	import Sentiment from '$lib/features/sentiment/Sentiment.svelte'
</script>

<div class="flex flex-col items-center justify-center">
	<Sentiment />
	<Counter />
	<Notifications />
</div>
