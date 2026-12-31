import type { Lesson, Verse } from '../../types';

const gen2_7: Verse = {
	ref: 'Genesis 2:7',
	text: 'then the LORD God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living creature.'
};
const gen2_8: Verse = {
	ref: 'Genesis 2:8',
	text: 'And the LORD God planted a garden in Eden, in the east, and there he put the man whom he had formed.'
};
const gen2_9: Verse = {
	ref: 'Genesis 2:9',
	text: 'And out of the ground the LORD God made to spring up every tree that is pleasant to the sight and good for food. The tree of life was in the midst of the garden, and the tree of the knowledge of good and evil.'
};
const gen2_15: Verse = {
	ref: 'Genesis 2:15',
	text: 'The LORD God took the man and put him in the garden of Eden to work it and keep it.'
};
const gen2_16_17: Verse = {
	ref: 'Genesis 2:16–17',
	text: 'And the LORD God commanded the man, saying, “You may surely eat of every tree of the garden, but of the tree of the knowledge of good and evil you shall not eat, for in the day that you eat of it you shall surely die.”'
};

const gen2_8_3_22: Verse = {
	ref: 'Genesis 2:8–17; 3:22',
	text: 'And the LORD God planted a garden in Eden… A river flowed out of Eden to water the garden… “…but of the tree of the knowledge of good and evil you shall not eat…” … “…lest he reach out his hand and take also of the tree of life and eat, and live forever—”'
};
const gen2_7_15: Verse = {
	ref: 'Genesis 2:7–15',
	text: 'then the LORD God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living creature. And the LORD God planted a garden in Eden, in the east… The LORD God took the man and put him in the garden of Eden to work it and keep it.'
};

export const lesson: Lesson = {
	id: 'the-garden-of-eden',
	title: 'The garden of Eden',
	passage: 'Genesis 2:4–17',
	live: true,
	illustration: 'vineyard',
	video: {
		src: '/media/bible-stories/adam-and-eve/the-garden-of-eden/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/the-garden-of-eden/poster.webp',
		duration: '0:43'
	},
	story: [
		{
			// Genesis 2:7
			id: 'from-the-dust',
			title: 'From the dust',
			body: 'God formed the first man from the dust of the ground. Then he breathed into him the breath of life, and the man became a living person. His name was Adam.',
			verse: gen2_7,
			image: '/media/bible-stories/adam-and-eve/the-garden-of-eden/from-the-dust.webp'
		},
		{
			// Genesis 2:8–10
			id: 'a-garden-in-eden',
			title: 'A garden in Eden',
			body: 'God planted a garden in Eden, full of trees that were beautiful and good for food. A river flowed through it to water the garden.',
			verse: gen2_8,
			image: '/media/bible-stories/adam-and-eve/the-garden-of-eden/a-garden-in-eden.webp'
		},
		{
			// Genesis 2:9
			id: 'two-trees',
			title: 'Two trees',
			body: 'In the middle of the garden stood two special trees: the tree of life, and the tree of the knowledge of good and evil.',
			verse: gen2_9,
			image: '/media/bible-stories/adam-and-eve/the-garden-of-eden/two-trees.webp'
		},
		{
			// Genesis 2:15–17
			id: 'work-and-keep',
			title: 'Work it and keep it',
			body: 'God put Adam in the garden to work it and keep it. “You may eat from every tree,” God said, “but not from the tree of the knowledge of good and evil. If you eat from it, you will die.”',
			verse: gen2_16_17,
			image: '/media/bible-stories/adam-and-eve/the-garden-of-eden/work-and-keep.webp'
		}
	],
	exercises: [
		{
			id: 'a1-made-from',
			type: 'mc',
			prompt: 'What did God make the first man from?',
			options: ['The dust of the ground', 'A tree in the garden', 'Water from the river'],
			answer: 'The dust of the ground',
			verse: gen2_7
		},
		{
			id: 'a1-breath',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'God breathed into his nostrils the breath of ___.',
			options: ['life', 'wind', 'fire'],
			answer: 'life',
			verse: gen2_7
		},
		{
			id: 'a1-every-tree',
			type: 'truefalse',
			statement:
				'Adam was allowed to eat from every tree, even the tree of the knowledge of good and evil.',
			answer: false,
			verse: gen2_16_17
		},
		{
			id: 'a1-match',
			type: 'match',
			prompt: 'Match each one with what it was',
			pairs: [
				['Eden', 'The place where God planted a garden'],
				['The tree of life', 'Its fruit would let people live forever'],
				['The tree of the knowledge of good and evil', 'The one tree Adam must not eat from'],
				['The river', 'Watered the garden']
			],
			verse: gen2_8_3_22
		},
		{
			id: 'a1-why-garden',
			type: 'mc',
			prompt: 'Why did God put Adam in the garden?',
			options: ['To rest all day', 'To work it and keep it', 'To hide from the animals'],
			answer: 'To work it and keep it',
			verse: gen2_15
		},
		{
			id: 'a1-good-for-food',
			type: 'truefalse',
			statement: 'God filled the garden with trees that were beautiful and good for food.',
			answer: true,
			verse: gen2_9
		},
		{
			id: 'a1-middle',
			type: 'mc',
			prompt: 'What stood in the middle of the garden?',
			options: [
				'The tree of life and the tree of the knowledge of good and evil',
				'A great tower',
				'A house for Adam'
			],
			answer: 'The tree of life and the tree of the knowledge of good and evil',
			verse: gen2_9
		},
		{
			id: 'a1-order',
			type: 'order',
			prompt: 'Put these in order',
			items: [
				'God forms the man from the dust',
				'God breathes life into him',
				'God plants a garden in Eden',
				'God puts Adam in the garden to work it'
			],
			verse: gen2_7_15
		}
	]
};
