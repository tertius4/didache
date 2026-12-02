<script lang="ts">
	import type { MatchExercise } from '#lib/content/types.ts';
	import type { Status } from '#lib/lesson/engine.svelte.ts';
	import { tile } from '#lib/components/ui/classes.ts';
	import { shuffle } from '#lib/lesson/check.ts';

	type Side = 'left' | 'right';

	interface Props {
		exercise: MatchExercise;
		status: Status;
		onanswer: (answer: Record<string, string> | null) => void;
	}

	const { exercise, status, onanswer }: Props = $props();

	/** One theme colour per pair (see `--color-pair-*` in app.css). */
	const colors = [1, 2, 3, 4, 5].map((n) => `var(--color-pair-${n})`);

	const lefts = $derived(shuffle(exercise.pairs.map(([l]) => l)));
	const rights = $derived(shuffle(exercise.pairs.map(([, r]) => r)));

	let pairs = $state<Record<string, string>>({});
	/** The item tapped first: a pair can be started from either column. */
	let active = $state<{ side: Side; label: string } | null>(null);
	const locked = $derived(status !== 'answering');
	const made = $derived(Object.keys(pairs).length);

	/** Each pair gets a colour based on when it was made. */
	const pairOrder = $derived(Object.keys(pairs));

	function colorForLeft(left: string): string | undefined {
		const i = pairOrder.indexOf(left);
		return i >= 0 ? colors[i % colors.length] : undefined;
	}

	function leftForRight(right: string): string | undefined {
		return Object.keys(pairs).find((l) => pairs[l] === right);
	}

	function emit() {
		onanswer(Object.keys(pairs).length === exercise.pairs.length ? { ...pairs } : null);
	}

	function isActive(side: Side, label: string): boolean {
		return active?.side === side && active.label === label;
	}

	/** Pairs two items, first freeing either of them from an earlier pair. */
	function pair(left: string, right: string) {
		const owner = leftForRight(right);
		if (owner) delete pairs[owner];
		pairs[left] = right;
		active = null;
		emit();
	}

	/** Tapping a paired item (with nothing waiting on the other side) undoes its pair. */
	function unpair(left: string) {
		delete pairs[left];
		active = null;
		emit();
	}

	function select(side: Side, label: string) {
		active = isActive(side, label) ? null : { side, label };
	}

	function tapLeft(left: string) {
		if (active?.side === 'right') {
			pair(left, active.label);
		} else if (pairs[left]) {
			unpair(left);
		} else {
			select('left', left);
		}
	}

	function tapRight(right: string) {
		const owner = leftForRight(right);
		if (active?.side === 'left') {
			pair(active.label, right);
		} else if (owner) {
			unpair(owner);
		} else {
			select('right', right);
		}
	}
</script>

<h2 class="text-2xl">{exercise.prompt}</h2>
<p class="mt-1 text-foreground-muted">
	Pair each item on the left with one on the right. Tap any item, then its match.
</p>

{#snippet item(
	label: string,
	color: string | undefined,
	props: { active?: boolean; disabled: boolean; onclick: () => void }
)}
	<button
		type="button"
		class={[
			tile(
				{
					selected: props.active,
					paired: !!color,
					correct: status === 'correct',
					wrong: status === 'wrong'
				},
				'p-3 text-center'
			),
			'min-h-16 text-[15px] disabled:text-foreground'
		]}
		style:--pair={color}
		disabled={props.disabled}
		aria-pressed={props.active === undefined ? undefined : props.active}
		onclick={props.onclick}
	>
		{label}
	</button>
{/snippet}

<div class="mt-5 grid grid-cols-2 gap-3">
	<div class="grid content-start gap-2.5">
		{#each lefts as left (left)}
			{@render item(left, colorForLeft(left), {
				active: isActive('left', left),
				disabled: locked,
				onclick: () => tapLeft(left)
			})}
		{/each}
	</div>
	<div class="grid content-start gap-2.5">
		{#each rights as right (right)}
			{@const owner = leftForRight(right)}
			{@render item(right, owner ? colorForLeft(owner) : undefined, {
				active: isActive('right', right),
				disabled: locked,
				onclick: () => tapRight(right)
			})}
		{/each}
	</div>
</div>

<p class="mt-4 text-center text-sm text-foreground-muted" aria-live="polite">
	{made} of {exercise.pairs.length} pairs matched
</p>
