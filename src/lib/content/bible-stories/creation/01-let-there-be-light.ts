import type { Lesson, Verse } from '../../types';

const gen1_1: Verse = {
	ref: 'Genesis 1:1',
	text: 'In the beginning, God created the heavens and the earth.'
};
const gen1_1_2: Verse = {
	ref: 'Genesis 1:1–2',
	text: 'In the beginning, God created the heavens and the earth. The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.'
};
const gen1_3: Verse = {
	ref: 'Genesis 1:3',
	text: 'And God said, “Let there be light,” and there was light.'
};
const gen1_4: Verse = {
	ref: 'Genesis 1:4',
	text: 'And God saw that the light was good. And God separated the light from the darkness.'
};
const gen1_6: Verse = {
	ref: 'Genesis 1:6',
	text: 'And God said, “Let there be an expanse in the midst of the waters, and let it separate the waters from the waters.”'
};
const gen1_8: Verse = {
	ref: 'Genesis 1:8',
	text: 'And God called the expanse Heaven. And there was evening and there was morning, the second day.'
};
const gen1_9: Verse = {
	ref: 'Genesis 1:9',
	text: 'And God said, “Let the waters under the heavens be gathered together into one place, and let the dry land appear.” And it was so.'
};
const gen1_12: Verse = {
	ref: 'Genesis 1:12',
	text: 'The earth brought forth vegetation, plants yielding seed according to their own kinds, and trees bearing fruit in which is their seed, each according to its kind. And God saw that it was good.'
};

const gen1_3_13: Verse = {
	ref: 'Genesis 1:3–13',
	text: 'And God said, “Let there be light,” … the first day. … And God said, “Let there be an expanse in the midst of the waters” … the second day. … And God said, “… let the dry land appear.” … And God said, “Let the earth sprout vegetation…” … And there was evening and there was morning, the third day.'
};
const psa90_2: Verse = {
	ref: 'Psalm 90:2',
	text: 'Before the mountains were brought forth, or ever you had formed the earth and the world, from everlasting to everlasting you are God.'
};

export const lesson: Lesson = {
	id: 'let-there-be-light',
	title: 'Let there be light',
	passage: 'Genesis 1:1–13',
	live: true,
	illustration: 'world',
	video: {
		src: '/media/bible-stories/creation/let-there-be-light/video.mp4',
		poster: '/media/bible-stories/creation/let-there-be-light/poster.webp',
		duration: '0:45'
	},
	story: [
		{
			// Genesis 1:1–2
			id: 'in-the-beginning',
			title: 'In the beginning',
			body: 'In the beginning, God created the heavens and the earth. Before anything else existed, there was God. At first the earth was dark and empty, covered with deep water.',
			verse: gen1_1_2,
			image: '/media/bible-stories/creation/let-there-be-light/in-the-beginning.webp'
		},
		{
			// Genesis 1:3–5
			id: 'let-there-be-light',
			title: 'Let there be light',
			body: 'Then God spoke: “Let there be light,” and there was light. God saw that the light was good. He called the light Day and the darkness Night. That was the first day.',
			verse: gen1_3,
			image: '/media/bible-stories/creation/let-there-be-light/let-there-be-light.webp'
		},
		{
			// Genesis 1:6–8
			id: 'sky-and-sea',
			title: 'Sky and sea',
			body: 'On the second day God made the sky. He spread it out like a great dome, with the waters below and the clouds above.',
			verse: gen1_6,
			image: '/media/bible-stories/creation/let-there-be-light/sky-and-sea.webp'
		},
		{
			// Genesis 1:9–13
			id: 'land-and-plants',
			title: 'Land and plants',
			body: 'On the third day God gathered the waters into seas, and dry land appeared. He filled it with grass, plants and trees full of fruit. And God saw that it was good.',
			verse: gen1_12,
			image: '/media/bible-stories/creation/let-there-be-light/land-and-plants.webp'
		}
	],
	exercises: [
		{
			id: 'c1-how-light',
			type: 'mc',
			prompt: 'How did God make the light?',
			options: ['He lit a fire', 'He spoke: “Let there be light”', 'It was always there'],
			answer: 'He spoke: “Let there be light”',
			verse: gen1_3
		},
		{
			id: 'c1-created',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'In the beginning, God ___ the heavens and the earth.',
			options: ['created', 'found', 'painted'],
			answer: 'created',
			verse: gen1_1
		},
		{
			id: 'c1-dark-and-empty',
			type: 'truefalse',
			statement: 'At first the earth was dark, empty and covered with water.',
			answer: true,
			verse: gen1_1_2
		},
		{
			id: 'c1-order',
			type: 'order',
			prompt: 'Put the first three days in order',
			items: ['Light', 'Sky', 'Dry land and plants'],
			verse: gen1_3_13
		},
		{
			id: 'c1-gathered-waters',
			type: 'mc',
			prompt: 'What happened when God gathered the waters together?',
			options: ['Dry land appeared', 'It began to rain', 'The sun came out'],
			answer: 'Dry land appeared',
			verse: gen1_9
		},
		{
			id: 'c1-light-good',
			type: 'mc',
			prompt: 'What did God think of the light?',
			options: ['It was good', 'It was too bright', 'It was too small'],
			answer: 'It was good',
			verse: gen1_4
		},
		{
			id: 'c1-god-first',
			type: 'truefalse',
			statement: 'Before anything was made, there was nothing at all, not even God.',
			answer: false,
			verse: psa90_2,
			explanation: 'God was there before anything else. He made everything that exists.'
		},
		{
			id: 'c1-second-day',
			type: 'mc',
			prompt: 'What did God make on the second day?',
			options: ['The sky', 'The sun', 'The animals'],
			answer: 'The sky',
			verse: gen1_8
		}
	]
};
