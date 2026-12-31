import type { Lesson, Verse } from '../../types';

const gen3_1: Verse = {
	ref: 'Genesis 3:1',
	text: 'Now the serpent was more crafty than any other beast of the field that the LORD God had made. He said to the woman, “Did God actually say, ‘You shall not eat of any tree in the garden’?”'
};
const gen3_4: Verse = {
	ref: 'Genesis 3:4',
	text: 'But the serpent said to the woman, “You will not surely die.”'
};
const gen3_4_5: Verse = {
	ref: 'Genesis 3:4–5',
	text: 'But the serpent said to the woman, “You will not surely die. For God knows that when you eat of it your eyes will be opened, and you will be like God, knowing good and evil.”'
};
const gen3_6: Verse = {
	ref: 'Genesis 3:6',
	text: 'So when the woman saw that the tree was good for food, and that it was a delight to the eyes, and that the tree was to be desired to make one wise, she took of its fruit and ate, and she also gave some to her husband who was with her, and he ate.'
};
const gen3_7: Verse = {
	ref: 'Genesis 3:7',
	text: 'Then the eyes of both were opened, and they knew that they were naked. And they sewed fig leaves together and made themselves loincloths.'
};

const gen3_1_7: Verse = {
	ref: 'Genesis 3:1–7',
	text: 'He said to the woman, “Did God actually say…?” … But the serpent said to the woman, “You will not surely die.” … she took of its fruit and ate, and she also gave some to her husband who was with her, and he ate. … And they sewed fig leaves together and made themselves loincloths.'
};
const gen3_4_7: Verse = {
	ref: 'Genesis 3:4–7',
	text: 'But the serpent said to the woman, “You will not surely die.” … she took of its fruit and ate, and she also gave some to her husband who was with her, and he ate. … And they sewed fig leaves together and made themselves loincloths.'
};
const gen2_17_3_4: Verse = {
	ref: 'Genesis 2:17; 3:4',
	text: '“…of the tree of the knowledge of good and evil you shall not eat, for in the day that you eat of it you shall surely die.” … But the serpent said to the woman, “You will not surely die.”'
};

export const lesson: Lesson = {
	id: 'the-serpents-lie',
	title: 'The serpent’s lie',
	passage: 'Genesis 3:1–7',
	live: true,
	illustration: 'vineyard',
	video: {
		src: '/media/bible-stories/adam-and-eve/the-serpents-lie/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/the-serpents-lie/poster.webp',
		duration: '0:42'
	},
	story: [
		{
			// Genesis 3:1
			id: 'did-god-say',
			title: 'Did God say?',
			body: 'The serpent was more crafty than any other animal. It asked the woman, “Did God actually say, ‘You shall not eat of any tree in the garden’?”',
			verse: gen3_1,
			image: '/media/bible-stories/adam-and-eve/the-serpents-lie/did-god-say.webp'
		},
		{
			// Genesis 3:2–5
			id: 'you-will-not-die',
			title: 'You will not die',
			body: 'Eve said they must not eat from that one tree, or they would die. “You will not surely die,” said the serpent. It made God sound like he was keeping something good from them.',
			verse: gen3_4_5,
			image: '/media/bible-stories/adam-and-eve/the-serpents-lie/you-will-not-die.webp'
		},
		{
			// Genesis 3:6
			id: 'she-took-and-ate',
			title: 'She took and ate',
			body: 'The fruit looked good and beautiful. Eve took it and ate, and she gave some to Adam, who was with her, and he ate too.',
			verse: gen3_6,
			image: '/media/bible-stories/adam-and-eve/the-serpents-lie/she-took-and-ate.webp'
		},
		{
			// Genesis 3:7
			id: 'eyes-opened',
			title: 'Their eyes were opened',
			body: 'At once their eyes were opened. They knew they had done wrong, and for the first time they felt ashamed. They sewed fig leaves together to cover themselves.',
			verse: gen3_7,
			image: '/media/bible-stories/adam-and-eve/the-serpents-lie/eyes-opened.webp'
		}
	],
	exercises: [
		{
			id: 'a3-believe',
			type: 'mc',
			prompt: 'What did the serpent want Eve to believe?',
			options: [
				'That the fruit was poisonous',
				'That God could not be trusted',
				'That Adam was angry with her'
			],
			answer: 'That God could not be trusted',
			verse: gen3_4_5
		},
		{
			id: 'a3-not-die',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'The serpent said, “You will not surely ___.”',
			options: ['die', 'eat', 'sleep'],
			answer: 'die',
			verse: gen3_4
		},
		{
			id: 'a3-far-away',
			type: 'truefalse',
			statement: 'Adam was far away when Eve ate the fruit.',
			answer: false,
			verse: gen3_6,
			explanation: 'Adam was with her, and he ate too.'
		},
		{
			id: 'a3-order',
			type: 'order',
			prompt: 'Put these in order',
			items: [
				'The serpent asks a question',
				'The serpent says they will not die',
				'Eve eats the fruit',
				'Adam eats the fruit',
				'They cover themselves with fig leaves'
			],
			verse: gen3_1_7
		},
		{
			id: 'a3-match',
			type: 'match',
			prompt: 'Match each one with what they did',
			pairs: [
				['The serpent', 'Told a lie about God'],
				['Eve', 'Took the fruit and ate'],
				['Adam', 'Ate the fruit she gave him'],
				['Adam and Eve', 'Sewed fig leaves together']
			],
			verse: gen3_4_7
		},
		{
			id: 'a3-fig-leaves',
			type: 'mc',
			prompt: 'What did Adam and Eve use to cover themselves?',
			options: ['Fig leaves sewn together', 'Coats of wool', 'Hats of grass'],
			answer: 'Fig leaves sewn together',
			verse: gen3_7
		},
		{
			id: 'a3-truth',
			type: 'truefalse',
			statement: 'The serpent told Eve the truth about God.',
			answer: false,
			verse: gen2_17_3_4,
			explanation: 'The serpent lied. God had said they would die if they ate from that tree.'
		},
		{
			id: 'a3-gave-to',
			type: 'mc',
			prompt: 'Who did Eve give some of the fruit to?',
			options: ['Adam', 'The serpent', 'The animals'],
			answer: 'Adam',
			verse: gen3_6
		}
	]
};
