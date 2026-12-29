import type { Unit } from '../../types';
import { lesson as letThereBeLight } from './01-let-there-be-light';
import { lesson as godFillsTheWorld } from './02-god-fills-the-world';
import { lesson as veryGood } from './03-very-good';

export const creation: Unit = {
	id: 'creation',
	title: 'Creation',
	description: 'In the beginning God made everything, and it was very good. Genesis 1:1–2:3.',
	// Placeholder icon until the real one arrives.
	illustration: '/media/bible-stories/creation/icon.webp',
	lessons: [letThereBeLight, godFillsTheWorld, veryGood]
};
