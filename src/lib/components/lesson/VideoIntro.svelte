<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';
	import type { Lesson } from '#lib/content/types.ts';
	import Illustration from '#lib/components/illustrations/Illustration.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';

	interface Props {
		lesson: Lesson;
		/** Section and unit ids, for the close link back to the unit page. */
		section: string;
		unit: string;
		onplay: () => void;
		onended: () => void;
		onread: () => void;
		onpractice: () => void;
	}

	const { lesson, section, unit, onplay, onended, onread, onpractice }: Props = $props();

	/** How long the exit button stays up after a tap while the video plays in full screen. */
	const EXIT_BUTTON_MS = 2500;

	let flashTimer: ReturnType<typeof setTimeout> | undefined;
	let exitTimer: ReturnType<typeof setTimeout> | undefined;
	let started = false;
	let root: HTMLDivElement;
	let video = $state<HTMLVideoElement>();
	/** Whether the browser's own full screen is on, as opposed to only hiding the app's controls. */
	let nativeFullscreen = false;

	let paused = $state(true);
	let ended = $state(false);
	let muted = $state(false);
	let currentTime = $state(0);
	let duration = $state(0);
	/** Icon that briefly flashes in the centre after a tap, like a shorts player. */
	let flash = $state<'play' | 'pause' | null>(null);
	/** Full-screen mode: only the video shows; every other control and label is hidden. */
	let fullscreen = $state(false);
	let exitRevealed = $state(false);

	const progressPct = $derived(duration ? (currentTime / duration) * 100 : 0);
	const exitShown = $derived(paused || exitRevealed);

	onMount(() => leaveNativeFullscreen);

	/**
	 * Plays and pauses the element directly rather than through `bind:paused`, which rethrows a
	 * rejected play(). A tap on pause, Read story or close while the video is still starting
	 * interrupts play() on purpose, so that AbortError is expected and not logged.
	 * https://developer.chrome.com/blog/play-request-was-interrupted
	 */
	function toggle() {
		if (!video) return;

		if (ended) video.currentTime = 0;
		if (video.paused) {
			video.play().catch((error: unknown) => {
				if (!(error instanceof DOMException && error.name === 'AbortError')) console.error(error);
			});
		} else {
			video.pause();
		}
		// play() clears `paused` at once, before the play event fires.
		paused = video.paused;
		flash = paused ? 'pause' : 'play';
		clearTimeout(flashTimer);
		flashTimer = setTimeout(() => (flash = null), 500);
		if (fullscreen) revealExit();
	}

	/** Shows the exit button for a moment, so it doesn't sit over the picture while it plays. */
	function revealExit() {
		exitRevealed = true;
		clearTimeout(exitTimer);
		exitTimer = setTimeout(() => (exitRevealed = false), EXIT_BUTTON_MS);
	}

	/**
	 * Hides everything but the video. Where the browser allows it (Android, desktop, iPad) the
	 * page also goes properly full screen; iPhone Safari can't do that for anything but its own
	 * player, so there the video just covers the app, which already fills the screen.
	 */
	async function enterFullscreen() {
		fullscreen = true;
		revealExit();
		if (!document.fullscreenEnabled || document.fullscreenElement) return;

		try {
			await root.requestFullscreen();
			nativeFullscreen = true;
		} catch {
			// Refused (e.g. not from a tap): hiding the app's controls is still full screen enough.
		}
	}

	function exitFullscreen() {
		fullscreen = false;
		exitRevealed = false;
		clearTimeout(exitTimer);
		leaveNativeFullscreen();
	}

	function leaveNativeFullscreen() {
		if (document.fullscreenElement !== root) return;

		nativeFullscreen = false;
		document.exitFullscreen().catch(() => {});
	}

	/** The browser left full screen by itself (Esc, Android back): leave the mode too. */
	function onfullscreenchange() {
		if (!nativeFullscreen || document.fullscreenElement === root) return;

		nativeFullscreen = false;
		exitFullscreen();
	}

	function handlePlay() {
		paused = false;
		if (started) return;

		started = true;
		onplay();
	}

	/** Space or K toggles playback, unless a control has focus (it handles its own keys). */
	/** F switches full screen on and off, and Escape leaves it. */
	function onkeydown(e: KeyboardEvent) {
		if (!lesson.video) return;

		if (e.key === 'Escape' && fullscreen) {
			exitFullscreen();
			return;
		}
		if (e.key !== ' ' && e.key !== 'k' && e.key !== 'f') return;
		if (e.target instanceof HTMLElement && e.target.closest('button, a, input, textarea')) return;

		e.preventDefault();
		if (e.key !== 'f') {
			toggle();
			return;
		}
		if (fullscreen) {
			exitFullscreen();
		} else {
			enterFullscreen();
		}
	}
</script>

<svelte:window {onkeydown} />
<svelte:document {onfullscreenchange} />

<!--
	Full screen, over the scroll sheet, like a shorts player: the picture fills everything
	above a slim control bar. The bar doesn't overlap the video, so narration captions
	burned into the bottom of the picture stay readable.
	In full-screen mode it sits above everything (the Dev banner too) and shows only the video.
-->
<!-- Moving the mouse only brings back the exit button; tapping does that for touch. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	bind:this={root}
	class={[
		'fixed inset-0 animate-pop-in overflow-hidden bg-overlay text-on-overlay',
		fullscreen ? 'z-60' : 'z-20'
	]}
	onpointermove={fullscreen ? revealExit : undefined}
>
	{#if lesson.video?.poster && !fullscreen}
		<!-- Wider screens: fills the space either side of the 9:16 column. -->
		<img
			class="absolute inset-0 size-full scale-110 object-cover opacity-40 blur-2xl"
			src={lesson.video.poster}
			alt=""
		/>
	{/if}
	<!--
		Phones (any portrait screen): full width, the video covers the space edge to edge.
		Wider screens: a centred 9:16 column, so the picture isn't cropped to a thin strip.
	-->
	<div
		class={[
			'relative mx-auto flex h-full w-full flex-col',
			!fullscreen && '[@media(min-aspect-ratio:3/4)]:max-w-[calc(100dvh*9/16)]'
		]}
	>
		<div class="relative min-h-0 flex-1">
			{#if lesson.video}
				<!--
					On screens shorter than 9:16 the frame is trimmed from the top (mostly sky, under
					the title bar), never the bottom, where the captions and poster title sit.
					Captions are optional in the content data; add a .vtt per video when available.
					In full screen the whole frame shows, with black bars where the shape doesn't fit.
				-->
				<!-- svelte-ignore a11y_media_has_caption -->
				<video
					class={[
						'absolute inset-0 size-full',
						fullscreen ? 'object-contain' : 'object-cover object-bottom'
					]}
					src={lesson.video.src}
					poster={lesson.video.poster}
					playsinline
					preload="metadata"
					bind:this={video}
					bind:ended
					bind:muted
					bind:currentTime
					bind:duration
					onplay={handlePlay}
					onpause={() => (paused = true)}
					{onended}
				>
					{#if lesson.video.captions}
						<track
							kind="captions"
							src={lesson.video.captions}
							srclang="en"
							label="English"
							default
						/>
					{/if}
				</video>

				<!-- The whole picture is the play/pause button. -->
				<button
					type="button"
					class="absolute inset-0 grid cursor-pointer place-items-center"
					aria-label={paused ? 'Play video' : 'Pause video'}
					onclick={toggle}
				>
					{#if paused && !flash}
						<span
							class="grid size-20 place-items-center rounded-full bg-overlay/45 backdrop-blur-sm"
							transition:fade={{ duration: 150 }}
						>
							<Icon name={ended ? 'rotate-left' : 'play'} size={34} class={ended ? '' : 'ml-1'} />
						</span>
					{:else if flash}
						<span
							class="grid size-20 place-items-center rounded-full bg-overlay/45"
							out:fade={{ duration: 350 }}
						>
							<Icon name={flash} size={30} class={flash === 'play' ? 'ml-1' : ''} />
						</span>
					{/if}
				</button>
			{:else}
				<div
					class="flex size-full flex-col items-center justify-center gap-6 bg-surface-sunken paper-grain p-6 pt-20 text-center text-foreground"
				>
					<div class="w-4/5 max-w-sm overflow-hidden rounded-lg opacity-80 sepia-[.35]">
						<Illustration name={lesson.illustration} />
					</div>
					<p class="text-sm font-semibold tracking-widest text-foreground-muted uppercase">
						Video coming soon
					</p>
				</div>
			{/if}

			{#if fullscreen}
				<button
					type="button"
					class={[
						'absolute top-[calc(8px+env(safe-area-inset-top))] right-2 grid size-11 cursor-pointer',
						'place-items-center rounded-full bg-overlay/45 backdrop-blur-sm transition-opacity',
						exitShown ? 'opacity-100' : 'pointer-events-none opacity-0'
					]}
					aria-label="Exit full screen"
					onclick={exitFullscreen}
				>
					<Icon name="compress" size={20} />
				</button>
			{:else}
				<!-- Top: close, what this is, full screen and sound. Fades into the picture. -->
				<div
					class="pointer-events-none absolute inset-x-0 top-0 flex items-start gap-1 bg-linear-to-b from-overlay/75 to-transparent px-2 pt-[calc(8px+env(safe-area-inset-top))] pb-10"
				>
					<a
						class="pointer-events-auto grid size-11 flex-none place-items-center rounded-full text-on-overlay no-underline hover:bg-on-overlay/10"
						href={resolve('/learn/[section]/[unit]', { section, unit })}
						aria-label="Close lesson"
					>
						<Icon name="xmark" size={24} />
					</a>
					<div class="min-w-0 flex-1 pt-1">
						<p class="text-sm small-caps tracking-wide text-on-overlay/80">{lesson.passage}</p>
						<h1 class="truncate font-display text-2xl leading-tight font-semibold">
							{lesson.title}
						</h1>
					</div>
					{#if lesson.video}
						<button
							type="button"
							class="pointer-events-auto grid size-11 flex-none cursor-pointer place-items-center rounded-full hover:bg-on-overlay/10"
							aria-label={muted ? 'Turn sound on' : 'Mute'}
							aria-pressed={muted}
							onclick={() => (muted = !muted)}
						>
							<Icon name={muted ? 'volume-xmark' : 'volume-high'} size={22} />
						</button>
						<button
							type="button"
							class="pointer-events-auto grid size-11 flex-none cursor-pointer place-items-center rounded-full hover:bg-on-overlay/10"
							aria-label="Full screen"
							onclick={enterFullscreen}
						>
							<Icon name="expand" size={20} />
						</button>
					{/if}
				</div>
			{/if}
		</div>

		<!-- Bottom bar: where you are in the video, and what to do next. -->
		<div
			class={[
				'grid gap-2 bg-overlay px-4 pt-1 pb-[calc(12px+env(safe-area-inset-bottom))]',
				fullscreen && 'hidden'
			]}
		>
			{#if lesson.video}
				<input
					class="scrubber"
					type="range"
					min="0"
					max={duration || 0}
					step="0.1"
					bind:value={currentTime}
					style:--pct="{progressPct}%"
					aria-label="Video position"
				/>
			{/if}
			<div class="grid grid-cols-2 gap-3">
				<Button variant="overlay" class="px-3! whitespace-nowrap" onclick={onread}>
					<Icon name="book-open" size={18} /> Read story
				</Button>
				<Button class="px-3! whitespace-nowrap" onclick={onpractice}
					><Icon name="pencil" size={16} /> Start practice</Button
				>
			</div>
		</div>
	</div>
</div>

<style>
	/* A thin bar that thickens under the finger; the filled part shows how far along you are. */
	.scrubber {
		appearance: none;
		width: 100%;
		height: 1.25rem;
		background: transparent;
		cursor: pointer;
	}
	.scrubber::-webkit-slider-runnable-track {
		height: 4px;
		border-radius: 999px;
		background: linear-gradient(
			to right,
			var(--color-on-overlay) var(--pct),
			color-mix(in srgb, var(--color-on-overlay) 30%, transparent) var(--pct)
		);
	}
	.scrubber::-moz-range-track {
		height: 4px;
		border-radius: 999px;
		background: linear-gradient(
			to right,
			var(--color-on-overlay) var(--pct),
			color-mix(in srgb, var(--color-on-overlay) 30%, transparent) var(--pct)
		);
	}
	.scrubber::-webkit-slider-thumb {
		appearance: none;
		margin-top: -5px;
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: var(--color-on-overlay);
	}
	.scrubber::-moz-range-thumb {
		width: 14px;
		height: 14px;
		border: 0;
		border-radius: 999px;
		background: var(--color-on-overlay);
	}
</style>
