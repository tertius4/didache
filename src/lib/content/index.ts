import { showsDevLessons } from '#lib/stage.ts';
import type { Lesson, Section, Unit } from './types';
import { bibleStories } from './bible-stories/section';
import { theBigStory } from './the-big-story/section';
import { christInAllScripture } from './christ-in-all-scripture/section';

const allSections: Section[] = [bibleStories, theBigStory, christInAllScripture];

/** The unit as production shows it: only its approved lessons, or "coming soon" if none are. */
function liveUnit(unit: Unit): Unit {
	const lessons: Lesson[] = [];
	for (const lesson of unit.lessons) {
		if (lesson.live) lessons.push(lesson);
	}
	if (lessons.length === 0) return { ...unit, comingSoon: true, lessons };

	return { ...unit, lessons };
}

function liveSection(section: Section): Section {
	return { ...section, units: section.units.map(liveUnit) };
}

/** Every section; in a production build, lessons still waiting for approval are left out. */
export const sections: Section[] = showsDevLessons ? allSections : allSections.map(liveSection);

export function findSection(sectionId: string): Section | undefined {
	return sections.find((s) => s.id === sectionId);
}

export function findUnit(
	sectionId: string,
	unitId: string
): { section: Section; unit: Unit } | undefined {
	const section = findSection(sectionId);
	const unit = section?.units.find((u) => u.id === unitId);
	return section && unit ? { section, unit } : undefined;
}

/** Globally unique, stable key for a lesson; used for progress and analytics. */
export function lessonKey(sectionId: string, unitId: string, lessonId: string): string {
	return `${sectionId}/${unitId}/${lessonId}`;
}

export interface LessonLocation {
	section: Section;
	unit: Unit;
	lesson: Lesson;
	index: number;
	key: string;
}

export function findLesson(
	sectionId: string,
	unitId: string,
	lessonId: string
): LessonLocation | undefined {
	const found = findUnit(sectionId, unitId);
	if (!found) return undefined;

	const { section, unit } = found;
	const index = unit.lessons.findIndex((l) => l.id === lessonId);
	if (index < 0) return undefined;

	return {
		section,
		unit,
		lesson: unit.lessons[index],
		index,
		key: lessonKey(section.id, unit.id, lessonId)
	};
}

/** Every lesson route, for prerendering. */
export function allLessonParams(): { section: string; unit: string; lesson: string }[] {
	return sections.flatMap((section) =>
		section.units.flatMap((unit) =>
			unit.lessons.map((lesson) => ({ section: section.id, unit: unit.id, lesson: lesson.id }))
		)
	);
}
