import type { Lesson, Verse } from '../../types';

const gen1_2: Verse = {
	ref: 'Genesis 1:2',
	text: 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.'
};
const gen1_16: Verse = {
	ref: 'Genesis 1:16',
	text: 'And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars.'
};
const gen1_21: Verse = {
	ref: 'Genesis 1:21',
	text: 'So God created the great sea creatures and every living creature that moves, with which the waters swarm, according to their kinds, and every winged bird according to its kind. And God saw that it was good.'
};
const gen1_22: Verse = {
	ref: 'Genesis 1:22',
	text: 'And God blessed them, saying, “Be fruitful and multiply and fill the waters in the seas, and let birds multiply on the earth.”'
};
const gen1_25: Verse = {
	ref: 'Genesis 1:25',
	text: 'And God made the beasts of the earth according to their kinds and the livestock according to their kinds, and everything that creeps on the ground according to its kind. And God saw that it was good.'
};

const gen1_16_19: Verse = {
	ref: 'Genesis 1:16–19',
	text: 'And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars. … And there was evening and there was morning, the fourth day.'
};
const gen1_3_23: Verse = {
	ref: 'Genesis 1:3–23',
	text: 'And God said, “Let there be light,” and there was light. … And there was evening and there was morning, the first day. … And God said, “Let the waters swarm with swarms of living creatures, and let birds fly above the earth…” … And there was evening and there was morning, the fifth day.'
};
const gen1_16_24: Verse = {
	ref: 'Genesis 1:16–24',
	text: 'And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars. … And God said, “Let the waters swarm with swarms of living creatures, and let birds fly above the earth across the expanse of the heavens.” … And God said, “Let the earth bring forth living creatures according to their kinds—livestock and creeping things and beasts of the earth…”'
};
const gen1_14_24: Verse = {
	ref: 'Genesis 1:14–24',
	text: 'And God said, “Let there be lights in the expanse of the heavens…” … the fourth day. … And God said, “Let the waters swarm with swarms of living creatures, and let birds fly above the earth…” … the fifth day. … And God said, “Let the earth bring forth living creatures according to their kinds…”'
};

export const lesson: Lesson = {
	id: 'god-fills-the-world',
	title: 'God fills the world',
	passage: 'Genesis 1:14–25',
	live: true,
	illustration: 'dove',
	video: {
		src: '/media/bible-stories/creation/god-fills-the-world/video.mp4',
		poster: '/media/bible-stories/creation/god-fills-the-world/poster.webp',
		duration: '0:44'
	},
	story: [
		{
			// Genesis 1:14–19
			id: 'sun-moon-and-stars',
			title: 'Sun, moon and stars',
			body: 'On the fourth day God made the sun to rule the day and the moon to rule the night. He made the stars too, more than anyone can count.',
			verse: gen1_16,
			image: '/media/bible-stories/creation/god-fills-the-world/sun-moon-and-stars.webp'
		},
		{
			// Genesis 1:20–23
			id: 'fish-and-birds',
			title: 'Fish and birds',
			body: 'On the fifth day God filled the seas with fish and great sea creatures, and the sky with birds. He blessed them and told them to multiply and fill the earth.',
			verse: gen1_22,
			image: '/media/bible-stories/creation/god-fills-the-world/fish-and-birds.webp'
		},
		{
			// Genesis 1:24–25
			id: 'animals-of-every-kind',
			title: 'Animals of every kind',
			body: 'On the sixth day God made animals to live on the land: cattle and sheep, creeping things and wild animals, each according to its kind.',
			verse: gen1_25,
			image: '/media/bible-stories/creation/god-fills-the-world/animals-of-every-kind.webp'
		},
		{
			// Genesis 1:1–25
			id: 'made-and-filled',
			title: 'Made and filled',
			body: 'Do you see the pattern? First God made the spaces: day and night, sky and sea, and land. Then he filled each one. God does everything with order and care.',
			verse: gen1_2,
			image: '/media/bible-stories/creation/god-fills-the-world/made-and-filled.webp'
		}
	],
	exercises: [
		{
			id: 'c2-fourth-day',
			type: 'mc',
			prompt: 'What did God make on the fourth day?',
			options: ['Fish and birds', 'The sun, the moon and the stars', 'Grass and trees'],
			answer: 'The sun, the moon and the stars',
			verse: gen1_16_19
		},
		{
			id: 'c2-light-first',
			type: 'truefalse',
			statement: 'God made the fish and the birds before the light.',
			answer: false,
			verse: gen1_3_23,
			explanation: 'God made the light on the first day, and the fish and the birds on the fifth.'
		},
		{
			id: 'c2-kind',
			type: 'fill',
			prompt: 'Complete the sentence',
			text: 'God made the animals, each according to its ___.',
			options: ['kind', 'size', 'colour'],
			answer: 'kind',
			verse: gen1_25
		},
		{
			id: 'c2-match',
			type: 'match',
			prompt: 'Match each space with what God filled it with',
			pairs: [
				['Sky by day and night', 'Sun, moon and stars'],
				['Sea', 'Fish'],
				['Air', 'Birds'],
				['Land', 'Animals']
			],
			verse: gen1_16_24
		},
		{
			id: 'c2-order',
			type: 'order',
			prompt: 'Put these in the order God made them',
			items: ['Sun, moon and stars', 'Fish and birds', 'Animals on the land'],
			verse: gen1_14_24
		},
		{
			id: 'c2-rule',
			type: 'mc',
			prompt: 'What did God make the sun and the moon to do?',
			options: ['Rule the day and the night', 'Make the sea warm', 'Wake up the animals'],
			answer: 'Rule the day and the night',
			verse: gen1_16
		},
		{
			id: 'c2-blessed',
			type: 'truefalse',
			statement: 'God blessed the fish and the birds and told them to multiply.',
			answer: true,
			verse: gen1_22
		},
		{
			id: 'c2-sea-creatures',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'So God created the great sea ___ and every living creature that moves.',
			options: ['creatures', 'waves', 'ships'],
			answer: 'creatures',
			verse: gen1_21
		}
	]
};
