<script lang="ts">
	import { dev } from '$app/env';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import type { LessonLocation } from '#lib/content/index.ts';
	import type { AnyAnswer, Exercise } from '#lib/content/types.ts';
	import { LessonSession } from '#lib/lesson/engine.svelte.ts';
	import { incompleteHint } from '#lib/lesson/check.ts';
	import { progress } from '#lib/progress/store.svelte.ts';
	import { scrollPageToTop } from '#lib/components/ui/scroll.ts';
	import { track } from '#lib/analytics.ts';
	import ExerciseView from '#lib/components/exercises/ExerciseView.svelte';
	import { sheetBars } from '#lib/components/ui/sheet-bars.svelte.ts';
	import ActionBar from '#lib/components/ui/ActionBar.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import ProgressBar from './ProgressBar.svelte';
	import StoryCard from './StoryCard.svelte';
	import VideoIntro from './VideoIntro.svelte';
	import FeedbackBanner from './FeedbackBanner.svelte';
	import LessonComplete from './LessonComplete.svelte';

	interface Props {
		/** Mounted inside a {#key}, so `location` never changes for one instance. */
		location: LessonLocation;
	}

	const { location }: Props = $props();

	/** Exercise types where one tap is the whole answer, so it is checked straight away. */
	const INSTANT: ReadonlySet<Exercise['type']> = new Set(['mc', 'truefalse', 'fill']);

	// svelte-ignore state_referenced_locally
	const { section, unit, lesson, key } = location;
	const ids = { section: section.id, unit: unit.id, lesson: lesson.id };
	const session = new LessonSession(lesson.exercises);
	const startedAt = Date.now();

	let phase = $state<'video' | 'story' | 'exercises' | 'complete'>('video');
	let cardIndex = $state(0);
	let answer = $state<AnyAnswer | null>(null);
	let lastCorrect = $state(false);
	let unitComplete = $state(false);

	const card = $derived(lesson.story[cardIndex]);
	const lastCard = $derived(cardIndex === lesson.story.length - 1);
	/** Fetched ahead so the next card's picture is there when "Next" is tapped. */
	const nextImage = $derived(lesson.story[cardIndex + 1]?.image);
	const instant = $derived(session.current ? INSTANT.has(session.current.type) : false);
	/** Why "Check" is still disabled, shown above it. */
	const hint = $derived(currentHint());
	const barValue = $derived(currentBarValue());
	const progressLabel = $derived(phase === 'story' ? 'Story progress' : 'Exercise progress');
	const answered = $derived(session.status !== 'answering');
	const checkDisabled = $derived(answer === null || answered);
	const showDevSkip = $derived(dev && phase !== 'complete');

	onMount(() => {
		return () => {
			// Only clear our own bar: the next lesson may already have set its own.
			if (sheetBars.top === topBar) sheetBars.top = undefined;
			if (phase !== 'complete') {
				track('lesson_abandoned', { ...ids, phase, solved: session.solved, total: session.total });
			}
		};
	});

	function currentHint(): string | null {
		if (answer !== null || !session.current) return null;

		return incompleteHint(session.current);
	}

	function currentBarValue(): number {
		if (phase === 'story') return (cardIndex + 1) / lesson.story.length;

		return session.progress;
	}

	function goTo(next: typeof phase) {
		phase = next;
		// The close/progress bar sits on the sheet, above the scrolling text (ActionBar does the
		// same below it).
		const inLesson = next === 'story' || next === 'exercises';
		sheetBars.top = inLesson ? topBar : undefined;
		scrollPageToTop();
	}

	function readStory() {
		goTo('story');
		track('story_opened', ids);
		showCard(0);
	}

	function showCard(index: number) {
		cardIndex = index;
		track('story_card_viewed', { ...ids, card: lesson.story[index].id });
	}

	function prevCard() {
		if (cardIndex === 0) goTo('video');
		else showCard(cardIndex - 1);
	}

	function nextCard() {
		if (lastCard) goTo('exercises');
		else showCard(cardIndex + 1);
		scrollPageToTop();
	}

	function check() {
		const ex = session.current;
		if (answer === null || !ex) return;

		const result = session.submit(answer);
		lastCorrect = result.correct;
		track('exercise_answered', {
			...ids,
			exercise: ex.id,
			type: ex.type,
			correct: result.correct,
			attempt: result.attempt
		});
	}

	function onanswer(a: AnyAnswer | null) {
		answer = a;
		if (instant && a !== null && session.status === 'answering') check();
	}

	function continueOn() {
		session.next();
		answer = null;
		scrollPageToTop();
		if (session.done) finish();
	}

	function complete() {
		progress.markComplete(key);
		unitComplete =
			location.index === unit.lessons.length - 1 && progress.isUnitComplete(section.id, unit);
		goTo('complete');
	}

	function finish() {
		complete();
		track('lesson_completed', {
			...ids,
			accuracy: Math.round(session.accuracy * 100),
			duration_s: Math.round((Date.now() - startedAt) / 1000)
		});
		if (unitComplete) track('unit_completed', { section: section.id, unit: unit.id });
	}
</script>

{#snippet topBar()}
	<header class="flex items-center gap-3.5 px-4 py-3">
		<a
			class="p-1 text-xl text-foreground-muted no-underline hover:text-foreground"
			href={resolve('/learn/[section]/[unit]', { section: section.id, unit: unit.id })}
			aria-label="Close lesson"><Icon name="xmark" size={22} /></a
		>
		<ProgressBar value={barValue} label={progressLabel} />
	</header>
{/snippet}

<div class="flex flex-1 flex-col">
	<main class="px-5 pt-3 pb-6">
		{#if phase === 'video'}
			<VideoIntro
				{lesson}
				section={section.id}
				unit={unit.id}
				onplay={() => track('video_started', ids)}
				onended={() => track('video_completed', ids)}
				onread={readStory}
				onpractice={() => goTo('exercises')}
			/>
		{:else if phase === 'story'}
			<p class="mb-3 text-sm small-caps tracking-wide text-foreground-muted">
				{lesson.title} · {lesson.passage}
			</p>
			{#key cardIndex}
				<StoryCard {card} />
			{/key}
		{:else if phase === 'exercises' && session.current}
			{#if session.isRetry}
				<p class="mb-3 flex items-center gap-1.5 text-sm font-semibold text-warning-foreground">
					<Icon name="rotate-left" size={14} /> Let’s try this one again
				</p>
			{/if}
			{#key session.position}
				<ExerciseView exercise={session.current} status={session.status} {onanswer} />
			{/key}
		{:else if phase === 'complete'}
			<LessonComplete
				{lesson}
				accuracy={session.accuracy}
				total={session.total}
				{unitComplete}
				{location}
				context={ids}
			/>
		{/if}
	</main>

	{#if phase === 'story'}
		<ActionBar>
			<div class="grid grid-cols-[1fr_2fr] gap-3">
				<Button variant="ghost" onclick={prevCard}><Icon name="arrow-left" size={16} /> Back</Button
				>
				<Button onclick={nextCard}>
					{#if lastCard}
						<Icon name="pencil" size={16} /> Start practice
					{:else}
						Next <Icon name="arrow-right" size={16} />
					{/if}
				</Button>
			</div>
		</ActionBar>
	{:else if phase === 'exercises' && session.current}
		<!-- The bar stays put while the result slides up over it, so the lesson never jumps. -->
		<ActionBar>
			{#if instant}
				<p class="py-3.5 text-center text-foreground-muted">Tap your answer</p>
			{:else}
				{#if hint}
					<p
						id="check-hint"
						class="mb-2 text-center text-sm text-foreground-muted"
						aria-live="polite"
					>
						{hint}
					</p>
				{/if}
				<Button
					disabled={checkDisabled}
					aria-describedby={hint ? 'check-hint' : undefined}
					onclick={check}
				>
					<Icon name="check" size={16} />
					<span>Check</span>
				</Button>
			{/if}
			{#if answered}
				<FeedbackBanner exercise={session.current} correct={lastCorrect} oncontinue={continueOn} />
			{/if}
		</ActionBar>
	{/if}

	<!-- Dev-only shortcut: completes the lesson without analytics. `dev` is false in builds. -->
	{#if showDevSkip}
		<button
			type="button"
			onclick={complete}
			class="fixed right-3 bottom-36 z-20 cursor-pointer rounded-md border border-dashed border-warning bg-warning-soft px-2.5 py-1 text-xs font-semibold text-warning-foreground"
		>
			Skip lesson (dev)
		</button>
	{/if}
</div>

<svelte:head>
	{#if phase === 'story' && nextImage}
		<link rel="preload" as="image" href={nextImage} />
	{/if}
</svelte:head>
