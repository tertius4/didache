import type { Lesson, Verse } from '../../types';

const gen2_18: Verse = {
	ref: 'Genesis 2:18',
	text: 'Then the LORD God said, “It is not good that the man should be alone; I will make him a helper fit for him.”'
};
const gen2_20: Verse = {
	ref: 'Genesis 2:20',
	text: 'The man gave names to all livestock and to the birds of the heavens and to every beast of the field. But for Adam there was not found a helper fit for him.'
};
const gen2_21: Verse = {
	ref: 'Genesis 2:21',
	text: 'So the LORD God caused a deep sleep to fall upon the man, and while he slept took one of his ribs and closed up its place with flesh.'
};
const gen2_22: Verse = {
	ref: 'Genesis 2:22',
	text: 'And the rib that the LORD God had taken from the man he made into a woman and brought her to the man.'
};
const gen2_23: Verse = {
	ref: 'Genesis 2:23',
	text: 'Then the man said, “This at last is bone of my bones and flesh of my flesh; she shall be called Woman, because she was taken out of Man.”'
};

const gen2_18_22: Verse = {
	ref: 'Genesis 2:18–22',
	text: 'Then the LORD God said, “It is not good that the man should be alone…” … The man gave names to all livestock and to the birds of the heavens and to every beast of the field. … So the LORD God caused a deep sleep to fall upon the man… And the rib that the LORD God had taken from the man he made into a woman and brought her to the man.'
};

export const lesson: Lesson = {
	id: 'a-helper-fit-for-him',
	title: 'A helper fit for him',
	passage: 'Genesis 2:18–25',
	live: true,
	illustration: 'dove',
	video: {
		src: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/poster.webp',
		duration: '0:41'
	},
	story: [
		{
			// Genesis 2:18
			id: 'not-good-alone',
			title: 'Not good to be alone',
			body: 'Everything God made was good, but one thing was not good. “It is not good that the man should be alone,” God said. “I will make him a helper fit for him.”',
			verse: gen2_18,
			image: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/not-good-alone.webp'
		},
		{
			// Genesis 2:19–20
			id: 'naming-the-animals',
			title: 'Naming the animals',
			body: 'God brought all the animals to Adam, and Adam gave each one its name. But among all the animals, there was no one like him.',
			verse: gen2_20,
			image: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/naming-the-animals.webp'
		},
		{
			// Genesis 2:21–22
			id: 'made-from-his-rib',
			title: 'Made from his rib',
			body: 'God made Adam fall into a deep sleep. He took one of his ribs and made a woman from it. Then God brought her to the man.',
			verse: gen2_22,
			image: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/made-from-his-rib.webp'
		},
		{
			// Genesis 2:23–25
			id: 'bone-of-my-bones',
			title: 'Bone of my bones',
			body: 'Adam was overjoyed. “At last! Bone of my bones and flesh of my flesh!” God joined them as husband and wife, and they were together with nothing to be ashamed of.',
			verse: gen2_23,
			image: '/media/bible-stories/adam-and-eve/a-helper-fit-for-him/bone-of-my-bones.webp'
		}
	],
	exercises: [
		{
			id: 'a2-not-good',
			type: 'mc',
			prompt: 'What did God say was “not good”?',
			options: ['The animals', 'That the man was alone', 'The river in the garden'],
			answer: 'That the man was alone',
			verse: gen2_18
		},
		{
			id: 'a2-names',
			type: 'truefalse',
			statement: 'Adam gave names to all the animals.',
			answer: true,
			verse: gen2_20
		},
		{
			id: 'a2-rib',
			type: 'fill',
			prompt: 'Complete the sentence',
			text: 'God made the woman from one of Adam’s ___.',
			options: ['ribs', 'hands', 'hairs'],
			answer: 'ribs',
			verse: gen2_22
		},
		{
			id: 'a2-order',
			type: 'order',
			prompt: 'Put these in order',
			items: [
				'God says it is not good for the man to be alone',
				'Adam names the animals',
				'God makes Adam fall asleep',
				'God brings the woman to Adam'
			],
			verse: gen2_18_22
		},
		{
			id: 'a2-adam-said',
			type: 'mc',
			prompt: 'What did Adam say when he saw the woman?',
			options: [
				'“Who are you?”',
				'“Bone of my bones and flesh of my flesh!”',
				'“Where did you come from?”'
			],
			answer: '“Bone of my bones and flesh of my flesh!”',
			verse: gen2_23
		},
		{
			id: 'a2-no-one-like-him',
			type: 'truefalse',
			statement: 'Among all the animals, Adam found someone just like him.',
			answer: false,
			verse: gen2_20,
			explanation: 'None of the animals was a helper fit for him. So God made the woman.'
		},
		{
			id: 'a2-deep-sleep',
			type: 'mc',
			prompt: 'What was Adam doing when God took one of his ribs?',
			options: [
				'He was in a deep sleep',
				'He was naming the animals',
				'He was working in the garden'
			],
			answer: 'He was in a deep sleep',
			verse: gen2_21
		},
		{
			id: 'a2-flesh',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'This at last is bone of my bones and ___ of my flesh.',
			options: ['flesh', 'skin', 'heart'],
			answer: 'flesh',
			verse: gen2_23
		}
	]
};
