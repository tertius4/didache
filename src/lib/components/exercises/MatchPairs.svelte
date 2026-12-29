<script lang="ts">
	import type { MatchExercise } from '#lib/content/types.ts';
	import type { Status } from '#lib/lesson/engine.svelte.ts';
	import { tile } from '#lib/components/ui/classes.ts';
	import { shuffle } from '#lib/lesson/check.ts';

	type Side = 'left' | 'right';
	type Item = { label: string; color: string | undefined; active: boolean };

	interface Props {
		exercise: MatchExercise;
		status: Status;
		onanswer: (answer: Record<string, string> | null) => void;
	}

	const { exercise, status, onanswer }: Props = $props();

	/** One theme colour per pair (see `--color-pair-*` in app.css). */
	const colors = [1, 2, 3, 4, 5].map((n) => `var(--color-pair-${n})`);

	let pairs = $state<Record<string, string>>({});
	/** The item tapped first: a pair can be started from either column. */
	let active = $state<{ side: Side; label: string } | null>(null);

	const lefts = $derived(shuffle(exercise.pairs.map(([l]) => l)));
	const rights = $derived(shuffle(exercise.pairs.map(([, r]) => r)));
	const locked = $derived(status !== 'answering');
	const made = $derived(Object.keys(pairs).length);
	/** Each pair gets a colour based on when it was made. */
	const pairOrder = $derived(Object.keys(pairs));
	const leftItems = $derived(buildLeftItems());
	const rightItems = $derived(buildRightItems());

	function buildLeftItems(): Item[] {
		const items: Item[] = [];
		for (const label of lefts) {
			const color = colorForLeft(label);
			items.push({ label, color, active: isActive('left', label) });
		}
		return items;
	}

	function buildRightItems(): Item[] {
		const items: Item[] = [];
		for (const label of rights) {
			const owner = leftForRight(label);
			const color = owner ? colorForLeft(owner) : undefined;
			items.push({ label, color, active: isActive('right', label) });
		}
		return items;
	}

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

{#snippet item({ label, color, active }: Item, onclick: () => void)}
	<button
		type="button"
		class={[
			tile(
				{
					selected: active,
					paired: !!color,
					correct: status === 'correct',
					wrong: status === 'wrong'
				},
				'p-3 text-center'
			),
			'min-h-16 text-[15px] disabled:text-foreground'
		]}
		style:--pair={color}
		disabled={locked}
		aria-pressed={active}
		{onclick}
	>
		{label}
	</button>
{/snippet}

<div class="mt-5 grid grid-cols-2 gap-3">
	<div class="grid content-start gap-2.5">
		{#each leftItems as left (left.label)}
			{@render item(left, () => tapLeft(left.label))}
		{/each}
	</div>
	<div class="grid content-start gap-2.5">
		{#each rightItems as right (right.label)}
			{@render item(right, () => tapRight(right.label))}
		{/each}
	</div>
</div>

<p class="mt-4 text-center text-sm text-foreground-muted" aria-live="polite">
	{made} of {exercise.pairs.length} pairs matched
</p>
