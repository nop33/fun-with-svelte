<script lang="ts">
	import vaderSentiment from 'vader-sentiment';

	let answer = $state('');

	const sentiment = $derived.by(() => vaderSentiment.SentimentIntensityAnalyzer.polarity_scores(answer));
</script>

<h1 class="text-4xl font-bold">How do you feel today?</h1>
<input type="text" bind:value={answer} class="border-2 border-gray-300 rounded-md p-2" />
<p>{sentiment.pos > sentiment.neg ? '😀' : sentiment.pos < sentiment.neg ? '😞' : '😐'}</p>

<style>
	h1 {
		color: red;
	}

	p {
		font-size: 10rem;
	}
</style>
