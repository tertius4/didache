import type { Unit } from '../../types';
import { lesson as theGardenOfEden } from './01-the-garden-of-eden';
import { lesson as aHelperFitForHim } from './02-a-helper-fit-for-him';
import { lesson as theSerpentsLie } from './03-the-serpents-lie';
import { lesson as whereAreYou } from './04-where-are-you';
import { lesson as theCurseAndThePromise } from './05-the-curse-and-the-promise';
import { lesson as eastOfEden } from './06-east-of-eden';

export const adamAndEve: Unit = {
	id: 'adam-and-eve',
	title: 'Adam and Eve',
	description: 'The garden, the serpent and the first sin. Genesis 2:4–3:24.',
	// Placeholder icon until the real one arrives.
	illustration: '/media/bible-stories/adam-and-eve/icon.webp',
	lessons: [
		theGardenOfEden,
		aHelperFitForHim,
		theSerpentsLie,
		whereAreYou,
		theCurseAndThePromise,
		eastOfEden
	]
};
