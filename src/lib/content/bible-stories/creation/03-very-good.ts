import type { Lesson, Verse } from '../../types';

const gen1_27: Verse = {
	ref: 'Genesis 1:27',
	text: 'So God created man in his own image, in the image of God he created him; male and female he created them.'
};
const gen1_28: Verse = {
	ref: 'Genesis 1:28',
	text: 'And God blessed them. And God said to them, “Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth.”'
};
const gen1_29: Verse = {
	ref: 'Genesis 1:29',
	text: 'And God said, “Behold, I have given you every plant yielding seed that is on the face of all the earth, and every tree with seed in its fruit. You shall have them for food.”'
};
const gen1_31: Verse = {
	ref: 'Genesis 1:31',
	text: 'And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.'
};
const gen2_2: Verse = {
	ref: 'Genesis 2:2',
	text: 'And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done.'
};
const gen2_3: Verse = {
	ref: 'Genesis 2:3',
	text: 'So God blessed the seventh day and made it holy, because on it God rested from all his work that he had done in creation.'
};

const gen1_3_2_3: Verse = {
	ref: 'Genesis 1:3–2:3',
	text: 'And God said, “Let there be light,” … the first day. … And God made the two great lights … and the stars. … the fourth day. … And God made the beasts of the earth according to their kinds. … So God created man in his own image … the sixth day. … So God blessed the seventh day and made it holy, because on it God rested from all his work that he had done in creation.'
};
const gen1_3_2_2: Verse = {
	ref: 'Genesis 1:3–2:2',
	text: 'And God said, “Let there be light,” … the first day. … “Let there be an expanse in the midst of the waters” … the second day. … “Let the dry land appear.” … “Let the earth sprout vegetation” … the third day. … “Let there be lights in the expanse of the heavens” … the fourth day. … “Let the waters swarm with swarms of living creatures, and let birds fly above the earth” … the fifth day. … “Let the earth bring forth living creatures” … “Let us make man in our image” … the sixth day. … And he rested on the seventh day from all his work that he had done.'
};

export const lesson: Lesson = {
	id: 'very-good',
	title: 'Very good',
	passage: 'Genesis 1:26–2:3',
	live: true,
	illustration: 'scroll',
	video: {
		src: '/media/bible-stories/creation/very-good/video.mp4',
		poster: '/media/bible-stories/creation/very-good/poster.webp',
		duration: '0:47'
	},
	story: [
		{
			// Genesis 1:26–27
			id: 'in-his-image',
			title: 'In his image',
			body: 'Last of all, God made people. “God created man in his own image, male and female he created them.” People are not like the animals. We are made to know God.',
			verse: gen1_27,
			image: '/media/bible-stories/creation/very-good/in-his-image.webp'
		},
		{
			// Genesis 1:28–30
			id: 'fill-and-care',
			title: 'Fill the earth and care for it',
			body: 'God blessed them. He told them to have children, fill the earth, rule over it and care for every living thing. He gave them plants and fruit for food.',
			verse: gen1_28,
			image: '/media/bible-stories/creation/very-good/fill-and-care.webp'
		},
		{
			// Genesis 1:31
			id: 'very-good',
			title: 'Very good',
			body: 'God saw everything that he had made, and behold, it was very good. There was no sin, no sickness and no death. That was the sixth day.',
			verse: gen1_31,
			image: '/media/bible-stories/creation/very-good/very-good.webp'
		},
		{
			// Genesis 2:1–3
			id: 'the-seventh-day',
			title: 'The seventh day',
			body: 'On the seventh day God rested from all his work. He wasn’t tired. His work was finished. He blessed the seventh day and made it holy.',
			verse: gen2_3,
			image: '/media/bible-stories/creation/very-good/the-seventh-day.webp'
		}
	],
	exercises: [
		{
			id: 'c3-image',
			type: 'truefalse',
			statement: 'God made people in his own image.',
			answer: true,
			verse: gen1_27
		},
		{
			id: 'c3-why-rest',
			type: 'mc',
			prompt: 'Why did God rest on the seventh day?',
			options: ['He was tired', 'His work was finished', 'He forgot what to make next'],
			answer: 'His work was finished',
			verse: gen2_2,
			explanation: 'God never gets tired. He rested because everything he set out to make was done.'
		},
		{
			id: 'c3-very-good',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'And God saw everything that he had made, and behold, it was very ___.',
			options: ['good', 'big', 'new'],
			answer: 'good',
			verse: gen1_31
		},
		{
			id: 'c3-match',
			type: 'match',
			prompt: 'Match each day with what happened',
			pairs: [
				['Day 1', 'Light'],
				['Day 4', 'Sun, moon and stars'],
				['Day 6', 'Animals and people'],
				['Day 7', 'God rested and made the day holy']
			],
			verse: gen1_3_2_3
		},
		{
			id: 'c3-order',
			type: 'order',
			prompt: 'Put the seven days in order',
			items: [
				'Light',
				'Sky',
				'Land and plants',
				'Sun, moon and stars',
				'Fish and birds',
				'Animals and people',
				'Rest'
			],
			verse: gen1_3_2_2
		},
		{
			id: 'c3-food',
			type: 'mc',
			prompt: 'What did God give people for food?',
			options: ['Plants and fruit', 'Only bread', 'Nothing yet'],
			answer: 'Plants and fruit',
			verse: gen1_29
		},
		{
			id: 'c3-no-sin',
			type: 'truefalse',
			statement:
				'When God finished making everything, there was already sin and sickness in the world.',
			answer: false,
			verse: gen1_31,
			explanation: 'Everything God made was very good. Sin came into the world later.'
		},
		{
			id: 'c3-holy-day',
			type: 'mc',
			prompt: 'What did God do with the seventh day?',
			options: ['He blessed it and made it holy', 'He made more animals', 'He made the moon'],
			answer: 'He blessed it and made it holy',
			verse: gen2_3
		}
	]
};
