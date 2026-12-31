import type { Lesson, Verse } from '../../types';

const gen3_8: Verse = {
	ref: 'Genesis 3:8',
	text: 'And they heard the sound of the LORD God walking in the garden in the cool of the day, and the man and his wife hid themselves from the presence of the LORD God among the trees of the garden.'
};
const gen3_9: Verse = {
	ref: 'Genesis 3:9',
	text: 'But the LORD God called to the man and said to him, “Where are you?”'
};
const gen3_10: Verse = {
	ref: 'Genesis 3:10',
	text: 'And he said, “I heard the sound of you in the garden, and I was afraid, because I was naked, and I hid myself.”'
};
const gen3_11: Verse = {
	ref: 'Genesis 3:11',
	text: 'He said, “Who told you that you were naked? Have you eaten of the tree of which I commanded you not to eat?”'
};
const gen3_12: Verse = {
	ref: 'Genesis 3:12',
	text: 'The man said, “The woman whom you gave to be with me, she gave me fruit of the tree, and I ate.”'
};
const gen3_12_13: Verse = {
	ref: 'Genesis 3:12–13',
	text: 'The man said, “The woman whom you gave to be with me, she gave me fruit of the tree, and I ate.” Then the LORD God said to the woman, “What is this that you have done?” The woman said, “The serpent deceived me, and I ate.”'
};

const heb4_13: Verse = {
	ref: 'Hebrews 4:13',
	text: 'And no creature is hidden from his sight, but all are naked and exposed to the eyes of him to whom we must give account.'
};
const gen3_11_13: Verse = {
	ref: 'Genesis 3:11–13',
	text: 'He said, “Who told you that you were naked? Have you eaten of the tree of which I commanded you not to eat?” The man said, “The woman whom you gave to be with me, she gave me fruit of the tree, and I ate.” Then the LORD God said to the woman, “What is this that you have done?” The woman said, “The serpent deceived me, and I ate.”'
};
const gen3_8_13: Verse = {
	ref: 'Genesis 3:8–13',
	text: 'And they heard the sound of the LORD God walking in the garden… and the man and his wife hid themselves… among the trees of the garden. But the LORD God called to the man and said to him, “Where are you?” … The man said, “The woman whom you gave to be with me, she gave me fruit of the tree, and I ate.” … The woman said, “The serpent deceived me, and I ate.”'
};

export const lesson: Lesson = {
	id: 'where-are-you',
	title: 'Where are you?',
	passage: 'Genesis 3:8–13',
	live: true,
	illustration: 'vineyard',
	video: {
		src: '/media/bible-stories/adam-and-eve/where-are-you/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/where-are-you/poster.webp',
		duration: '0:32'
	},
	story: [
		{
			// Genesis 3:8
			id: 'hiding',
			title: 'Hiding',
			body: 'In the cool of the day, Adam and Eve heard the sound of the LORD God walking in the garden. Instead of running to him, they hid among the trees.',
			verse: gen3_8,
			image: '/media/bible-stories/adam-and-eve/where-are-you/hiding.webp'
		},
		{
			// Genesis 3:9–10
			id: 'where-are-you',
			title: 'Where are you?',
			body: 'God called to Adam, “Where are you?” God knew where he was. He was giving Adam the chance to come out. Adam said, “I was afraid, so I hid.”',
			verse: gen3_9,
			image: '/media/bible-stories/adam-and-eve/where-are-you/where-are-you.webp'
		},
		{
			// Genesis 3:11–13
			id: 'blaming',
			title: 'Blaming',
			body: '“Did you eat from the tree?” God asked. Adam blamed the woman. The woman blamed the serpent. No one said, “I did it. I’m sorry.”',
			verse: gen3_12_13,
			image: '/media/bible-stories/adam-and-eve/where-are-you/blaming.webp'
		}
	],
	exercises: [
		{
			id: 'a4-heard-god',
			type: 'mc',
			prompt: 'What did Adam and Eve do when they heard God in the garden?',
			options: ['They hid among the trees', 'They ran to meet him', 'They kept eating'],
			answer: 'They hid among the trees',
			verse: gen3_8
		},
		{
			id: 'a4-where',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'The LORD God called to the man, “Where are ___?”',
			options: ['you', 'they', 'we'],
			answer: 'you',
			verse: gen3_9
		},
		{
			id: 'a4-god-knew',
			type: 'truefalse',
			statement: 'God asked “Where are you?” because he did not know where Adam was.',
			answer: false,
			verse: heb4_13,
			explanation: 'God sees everything. He asked so that Adam would come out and answer him.'
		},
		{
			id: 'a4-match',
			type: 'match',
			prompt: 'Match each one with what happened',
			pairs: [
				['Adam blamed', 'The woman'],
				['The woman blamed', 'The serpent'],
				['God asked', '“Did you eat from the tree?”']
			],
			verse: gen3_11_13
		},
		{
			id: 'a4-why-hide',
			type: 'mc',
			prompt: 'Why did Adam hide?',
			options: ['He was playing a game', 'He was afraid', 'He was tired'],
			answer: 'He was afraid',
			verse: gen3_10
		},
		{
			id: 'a4-sorry',
			type: 'truefalse',
			statement: 'When God asked what had happened, Adam said, “I did it. I’m sorry.”',
			answer: false,
			verse: gen3_12,
			explanation: 'Adam blamed the woman, and the woman blamed the serpent.'
		},
		{
			id: 'a4-what-asked',
			type: 'mc',
			prompt: 'What did God ask Adam after he came out?',
			options: [
				'“Have you eaten of the tree?”',
				'“Have you named the animals?”',
				'“Is the garden watered?”'
			],
			answer: '“Have you eaten of the tree?”',
			verse: gen3_11
		},
		{
			id: 'a4-order',
			type: 'order',
			prompt: 'Put these in order',
			items: [
				'Adam and Eve hear God in the garden',
				'They hide among the trees',
				'God calls, “Where are you?”',
				'Adam blames the woman',
				'The woman blames the serpent'
			],
			verse: gen3_8_13
		}
	]
};
