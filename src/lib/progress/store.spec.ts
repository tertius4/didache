import { describe, expect, it } from 'vitest';
import { lessonKey } from '#lib/content/index.ts';
import type { Lesson, Unit } from '#lib/content/types.ts';
import { memoryStorage } from './storage';
import { Progress } from './store.svelte.ts';

const section = 'bible-stories';

function fixtureLesson(id: string, comingSoon = false): Lesson {
	return {
		id,
		title: id,
		passage: '',
		illustration: 'scroll',
		story: [],
		exercises: [],
		comingSoon
	};
}

// A test unit, so these tests don't depend on which lessons the app ships.
const unit: Unit = {
	id: 'test-unit',
	title: 'Test unit',
	description: '',
	lessons: [
		fixtureLesson('one'),
		fixtureLesson('two'),
		fixtureLesson('three'),
		fixtureLesson('soon', true)
	]
};
const [l1, l2, l3] = unit.lessons;

describe('Progress', () => {
	it('unlocks lessons sequentially', () => {
		const p = new Progress(memoryStorage());
		expect(p.isUnlocked(section, unit, l1.id)).toBe(true);
		expect(p.isUnlocked(section, unit, l2.id)).toBe(false);

		p.markComplete(lessonKey(section, unit.id, l1.id));
		expect(p.isUnlocked(section, unit, l2.id)).toBe(true);
		expect(p.isUnlocked(section, unit, l3.id)).toBe(false);
		expect(p.currentLessonId(section, unit)).toBe(l2.id);
	});

	it('persists across instances (reload)', () => {
		const storage = memoryStorage();
		const a = new Progress(storage);
		a.markComplete(lessonKey(section, unit.id, l1.id));
		a.markIntroSeen();

		const b = new Progress(storage);
		expect(b.isUnlocked(section, unit, l2.id)).toBe(true);
		expect(b.seenIntro).toBe(true);
	});

	it('keeps coming-soon lessons locked', () => {
		const p = new Progress(memoryStorage());
		const open = unit.lessons.filter((l) => !l.comingSoon);
		const soon = unit.lessons.find((l) => l.comingSoon)!;
		for (const l of open) {
			p.markComplete(lessonKey(section, unit.id, l.id));
		}
		expect(p.isUnlocked(section, unit, soon.id)).toBe(false);
		expect(p.currentLessonId(section, unit)).toBeUndefined();
		expect(p.isUnitComplete(section, unit)).toBe(false);
	});

	it('reports unit completion', () => {
		const open = { ...unit, lessons: unit.lessons.map((l) => ({ ...l, comingSoon: false })) };
		const p = new Progress(memoryStorage());
		for (const l of open.lessons) {
			p.markComplete(lessonKey(section, open.id, l.id));
		}
		expect(p.isUnitComplete(section, open)).toBe(true);
		expect(p.currentLessonId(section, open)).toBeUndefined();
	});

	it('ignores corrupt saved data', () => {
		const storage = memoryStorage();
		storage.set('didache:progress:v1', '{not json');
		const p = new Progress(storage);
		expect(p.completed).toEqual([]);
	});

	it('migrates progress saved under the old Unilogos key', () => {
		const storage = memoryStorage();
		storage.set('unilogos:progress:v1', JSON.stringify({ completed: ['a'], seenIntro: true }));
		const p = new Progress(storage);
		expect(p.completed).toEqual(['a']);
		expect(p.seenIntro).toBe(true);
		expect(storage.get('unilogos:progress:v1')).toBeNull();
		expect(storage.get('didache:progress:v1')).not.toBeNull();
	});
});
