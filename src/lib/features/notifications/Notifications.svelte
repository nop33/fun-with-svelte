<script lang="ts">
	import generateNotifications from './generateNotifications'
	import Notification1 from './Notification1.svelte'
	import Notification2 from './Notification2.svelte'
	import Notification3 from './Notification3.svelte'
	import Notification4 from './Notification4.svelte'

	let notifications = $state(generateNotifications(3))

	const handleRemove = (id: string) => {
		notifications = notifications.filter((notification) => notification.id !== id)
	}
</script>

<div class="max-w-2xl mx-auto mt-10">
	<h1 class="text-2xl font-bold">Notifications 1</h1>
	<ul class="mt-6">
		{#each notifications as notification}
			{@const dateObj = new Date(notification.date)}
			<li class="mb-4 border-b border-gray-200 pb-4">
				<Notification1 {...notification} onremove={handleRemove} />
			</li>
		{:else}
			<li>No notifications</li>
		{/each}
	</ul>
</div>

<div class="max-w-2xl mx-auto mt-10">
	<h1 class="text-2xl font-bold">Notifications 2</h1>
	<ul class="mt-6">
		{#each notifications as notification}
			{@const dateObj = new Date(notification.date)}
			<li class="mb-4 border-b border-gray-200 pb-4">
				<Notification2 {notification} onremove={handleRemove} />
			</li>
		{:else}
			<li>No notifications</li>
		{/each}
	</ul>
</div>

<div class="max-w-2xl mx-auto mt-10">
	<h1 class="text-2xl font-bold">Notifications 3</h1>
	<ul class="mt-6">
		{#each notifications as notification, index (notification.id)}
			{@const dateObj = new Date(notification.date)}
			<li class="mb-4 border-b border-gray-200 pb-4">
				<Notification3 {notification} onremove={handleRemove} />
			</li>
		{:else}
			<li>No notifications</li>
		{/each}
	</ul>
</div>

<div class="max-w-2xl mx-auto mt-10">
	<h1 class="text-2xl font-bold">Notifications 4</h1>
	<ul class="mt-6">
		{#each notifications as notification}
			{@const dateObj = new Date(notification.date)}
			<li class="mb-4 border-b border-gray-200 pb-4">
				<Notification4 {notification} onremove={handleRemove} />
			</li>
		{:else}
			<li>No notifications</li>
		{/each}
	</ul>
</div>
