<script lang="ts">
	import '@fontsource-variable/eb-garamond';
	import '@fontsource-variable/inter';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import ScrollSheet from '#lib/components/ui/ScrollSheet.svelte';
	import { initAnalytics } from '#lib/analytics.ts';
	import { progress } from '#lib/progress/store.svelte.ts';
	import { isDevSite } from '#lib/stage.ts';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();

	onMount(() => {
		progress.load();
		initAnalytics();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<!-- neutral-100 (--color-background); meta tags can't read CSS variables. -->
	<meta name="theme-color" content="#EAE4DF" />
	{#if isDevSite}
		<meta name="robots" content="noindex, nofollow" />
	{/if}
</svelte:head>

{#if isDevSite}
	<div
		class="fixed top-0 left-1/2 z-50 -translate-x-1/2 rounded-b-md bg-error-600 px-3 py-0.5 text-xs font-semibold text-neutral-50"
	>
		Dev site: lessons waiting for approval
	</div>
{/if}

<ScrollSheet>{@render children()}</ScrollSheet>
