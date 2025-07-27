<script lang="ts">
	import "../app.scss";

	import App from "$lib/app.svelte";
	import type { PageProps } from "./$types";

	const { data }: PageProps = $props();
</script>

<section class="hero is-fullheight">
	<div class="hero-body">
		<div class="grid is-gap-8">
			{#each data.apps as app}
				<div class="cell">
					<App {...app} />
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.hero {
		background: #2a7b9b;
		background: linear-gradient(
			90deg,
			rgba(42, 123, 155, 1) 0%,
			rgba(201, 84, 255, 1) 50%,
			rgba(237, 183, 83, 1) 100%
		);
	}

	.grid {
		width: 100%;
	}
</style>
