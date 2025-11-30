<script lang="ts">
	import CounterButton from '$lib/features/counter/CounterButton.svelte';
	import { onMount } from 'svelte';

	let count = $state(0);
	let paused = $state(false);
	let frequency = $state(1000);
	let interval: ReturnType<typeof setInterval>;

	const createInterval = () => {
		clearInterval(interval);

		if (!paused) {
			interval = setInterval(() => {
				count += 1;
			}, frequency);
		}
	};

	const pause = () => {
		clearInterval(interval);
		paused = true;
	};

	const resume = () => {
		paused = false;
		createInterval();
	};

	const updateFrequency = (factor: number) => {
		frequency *= factor;
		createInterval();
	};

	const reset = () => {
		count = 0;
		createInterval();
	};

	onMount(() => {
		createInterval();
	});
</script>

<h1 class="text-4xl font-bold">Count: {count}</h1>
<p class="text-lg">Frequency: {frequency}ms</p>

<div class="flex gap-2">
	<CounterButton onclick={() => reset()}>🔄 Reset</CounterButton>
	<CounterButton onclick={() => updateFrequency(2)}>⏮️ Slower</CounterButton>
	<CounterButton onclick={paused ? resume : pause}>{paused ? '▶️ Resume' : '⏹️ Paused'}</CounterButton>
	<CounterButton onclick={() => updateFrequency(0.5)}>⏭️ Faster</CounterButton>
</div>
