<script lang="ts">
	import { page } from "$app/state";

	const { name, icon, url } = $props();

	const proxiedUrl = `${page.url.protocol}//${page.url.hostname}${url}`;
</script>

<div class="container is-flex is-flex-direction-column is-align-items-center">
	<!-- svelte-ignore a11y_consider_explicit_label -->
	<a class="image is-128x128" href={proxiedUrl} style:background-image="url({icon})"> </a>
	<h2 class="subtitle has-text-centered has-text-black">{name}</h2>
</div>

<style>
	h2 {
		margin-top: 0.5rem;
		padding: 0.25rem 0.5rem;
		width: fit-content;
		background: #dbdbdbc7;
		border-radius: 0.5rem;
		white-space: nowrap;
		user-select: none;
	}

	.image {
		background-repeat: no-repeat;
		background-size: cover;
		background-color: #fff;
		background-position: center;
		border-radius: 1rem;
	}

	.image:hover {
		opacity: 0.8;
	}
</style>
