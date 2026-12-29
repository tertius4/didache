<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Unit } from '#lib/content/types.ts';
	import { lessonKey } from '#lib/content/index.ts';
	import { progress } from '#lib/progress/store.svelte.ts';
	import { track } from '#lib/analytics.ts';
	import Icon from '#lib/components/ui/Icon.svelte';

	interface Props {
		sectionId: string;
		unit: Unit;
	}

	const { sectionId, unit }: Props = $props();

	const chapters = $derived(buildChapters());

	function buildChapters() {
		const currentId = progress.currentLessonId(sectionId, unit);
		const list = [];
		for (const lesson of unit.lessons) {
			const complete = progress.isComplete(lessonKey(sectionId, unit.id, lesson.id));
			const current = lesson.id === currentId;
			const unlocked = progress.isUnlocked(sectionId, unit, lesson.id);
			list.push({ lesson, complete, current, unlocked });
		}
		return list;
	}
</script>

<ol class="divide-y divide-border border-y border-border">
	{#each chapters as { lesson, complete, current, unlocked }, i (lesson.id)}
		<li>
			<svelte:element
				this={unlocked ? 'a' : 'div'}
				class={[
					'flex items-center gap-4 py-4 text-foreground no-underline',
					unlocked ? 'group' : 'opacity-55',
					current && '-mx-3 rounded-lg bg-surface-sunken px-3'
				]}
				href={unlocked
					? resolve('/learn/[section]/[unit]/[lesson]', {
							section: sectionId,
							unit: unit.id,
							lesson: lesson.id
						})
					: undefined}
				aria-current={current ? 'step' : undefined}
				aria-disabled={unlocked ? undefined : 'true'}
				role={unlocked ? 'link' : undefined}
				onclick={() => {
					if (unlocked) {
						track('lesson_started', { section: sectionId, unit: unit.id, lesson: lesson.id });
					}
				}}
			>
				<span
					class={[
						'grid size-10 flex-none place-items-center rounded-full border font-display text-lg',
						complete && 'border-secondary bg-secondary text-on-secondary',
						current && 'border-primary bg-primary text-on-primary',
						!complete && !current && 'border-border-strong text-foreground-muted'
					]}
				>
					{#if complete}<span class="sr-only">Complete</span><Icon name="check" size={18} />
					{:else if current}<span class="sr-only">Up next</span><Icon name="play" size={16} />
					{:else if !unlocked}<span class="sr-only">Locked</span><Icon name="lock" size={16} />
					{:else}{i + 1}{/if}
				</span>
				<span class="grid min-w-0 flex-1">
					<span class="truncate font-display text-xl leading-snug group-hover:underline">
						<span class="text-foreground-muted">{i + 1}.</span>
						{lesson.title}
					</span>
					<span class="text-sm small-caps text-foreground-muted"
						>{lesson.comingSoon ? 'Coming soon' : lesson.passage}</span
					>
				</span>
				{#if lesson.video?.duration}
					<span class="text-sm text-foreground-muted tabular-nums">{lesson.video.duration}</span>
				{/if}
			</svelte:element>
		</li>
	{/each}
</ol>
