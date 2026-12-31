import type { Lesson, Verse } from '../../types';

const gen3_14: Verse = {
	ref: 'Genesis 3:14',
	text: 'The LORD God said to the serpent, “Because you have done this, cursed are you above all livestock and above all beasts of the field; on your belly you shall go, and dust you shall eat all the days of your life.”'
};
const gen3_15: Verse = {
	ref: 'Genesis 3:15',
	text: 'I will put enmity between you and the woman, and between your offspring and her offspring; he shall bruise your head, and you shall bruise his heel.'
};
const gen3_17_18: Verse = {
	ref: 'Genesis 3:17–18',
	text: '…cursed is the ground because of you; in pain you shall eat of it all the days of your life; thorns and thistles it shall bring forth for you; and you shall eat the plants of the field.'
};
const gen3_19: Verse = {
	ref: 'Genesis 3:19',
	text: 'By the sweat of your face you shall eat bread, till you return to the ground, for out of it you were taken; for you are dust, and to dust you shall return.'
};
const gen3_20: Verse = {
	ref: 'Genesis 3:20',
	text: 'The man called his wife’s name Eve, because she was the mother of all living.'
};
const gen3_21: Verse = {
	ref: 'Genesis 3:21',
	text: 'And the LORD God made for Adam and for his wife garments of skins and clothed them.'
};

const jesus_crushes_serpent: Verse = {
	ref: 'Genesis 3:15; Luke 1:31; Revelation 12:9; 1 John 3:8',
	text: '“…he shall bruise your head, and you shall bruise his heel.” … “…you will conceive in your womb and bear a son, and you shall call his name Jesus.” … that ancient serpent, who is called the devil… The reason the Son of God appeared was to destroy the works of the devil.'
};
const gen3_15_21: Verse = {
	ref: 'Genesis 3:15, 21',
	text: '“I will put enmity between you and the woman, and between your offspring and her offspring; he shall bruise your head, and you shall bruise his heel.” … And the LORD God made for Adam and for his wife garments of skins and clothed them.'
};
const gen3_14_19: Verse = {
	ref: 'Genesis 3:14–19',
	text: '“…on your belly you shall go…” … “…he shall bruise your head…” … “…cursed is the ground because of you… thorns and thistles it shall bring forth for you…” … “…for you are dust, and to dust you shall return.”'
};
const gen3_14_21: Verse = {
	ref: 'Genesis 3:14–21',
	text: 'The LORD God said to the serpent, “…cursed are you…” … “…he shall bruise your head…” … “…thorns and thistles it shall bring forth for you…” … The man called his wife’s name Eve… And the LORD God made for Adam and for his wife garments of skins and clothed them.'
};

export const lesson: Lesson = {
	id: 'the-curse-and-the-promise',
	title: 'The curse and the promise',
	passage: 'Genesis 3:14–21',
	live: true,
	illustration: 'scroll',
	video: {
		src: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/poster.webp',
		duration: '0:41'
	},
	story: [
		{
			// Genesis 3:14
			id: 'cursed-serpent',
			title: 'The serpent is cursed',
			body: 'God cursed the serpent. From now on it would crawl on its belly and eat dust all the days of its life.',
			verse: gen3_14,
			image: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/cursed-serpent.webp'
		},
		{
			// Genesis 3:15
			id: 'the-first-promise',
			title: 'The first promise',
			body: 'Then God made a promise. One day a child of the woman would crush the serpent’s head, even though his heel would be bruised. That child is Jesus.',
			verse: gen3_15,
			image: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/the-first-promise.webp'
		},
		{
			// Genesis 3:16–19
			id: 'thorns-and-dust',
			title: 'Thorns and dust',
			body: 'Sin brought pain into the world. Work would be hard, the ground would grow thorns, and one day Adam would die and return to the dust he came from.',
			verse: gen3_19,
			image: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/thorns-and-dust.webp'
		},
		{
			// Genesis 3:20–21
			id: 'garments-of-skin',
			title: 'Clothes of skin',
			body: 'Adam named his wife Eve, because she would be the mother of all living. And God, in his kindness, made clothes of skin for them and clothed them.',
			verse: gen3_21,
			image: '/media/bible-stories/adam-and-eve/the-curse-and-the-promise/garments-of-skin.webp'
		}
	],
	exercises: [
		{
			id: 'a5-child',
			type: 'mc',
			prompt: 'Who is the child of the woman who would crush the serpent’s head?',
			options: ['Adam', 'Noah', 'Jesus'],
			answer: 'Jesus',
			verse: jesus_crushes_serpent
		},
		{
			id: 'a5-kindly',
			type: 'truefalse',
			statement: 'After Adam and Eve sinned, God never spoke kindly to them again.',
			answer: false,
			verse: gen3_15_21,
			explanation: 'God made them a promise, and he made clothes for them and clothed them.'
		},
		{
			id: 'a5-dust',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'You are dust, and to dust you shall ___.',
			options: ['return', 'sleep', 'walk'],
			answer: 'return',
			verse: gen3_19
		},
		{
			id: 'a5-match',
			type: 'match',
			prompt: 'Match each one with what God said',
			pairs: [
				['The serpent', 'Would crawl on its belly'],
				['The woman’s child', 'Would crush the serpent’s head'],
				['The ground', 'Would grow thorns'],
				['Adam', 'Would return to the dust']
			],
			verse: gen3_14_19
		},
		{
			id: 'a5-clothes',
			type: 'mc',
			prompt: 'What did God make for Adam and Eve?',
			options: ['A house', 'Clothes of skin', 'A new garden'],
			answer: 'Clothes of skin',
			verse: gen3_21
		},
		{
			id: 'a5-thorns',
			type: 'truefalse',
			statement: 'Because of sin, the ground would grow thorns and work would be hard.',
			answer: true,
			verse: gen3_17_18
		},
		{
			id: 'a5-eve',
			type: 'mc',
			prompt: 'Why did Adam call his wife Eve?',
			options: [
				'She would be the mother of all living',
				'She was the first to eat the fruit',
				'It was the name of a flower'
			],
			answer: 'She would be the mother of all living',
			verse: gen3_20
		},
		{
			id: 'a5-order',
			type: 'order',
			prompt: 'Put these in order',
			items: [
				'God curses the serpent',
				'God promises a child who will crush the serpent’s head',
				'God says the ground will grow thorns',
				'Adam names his wife Eve',
				'God makes clothes of skin for them'
			],
			verse: gen3_14_21
		}
	]
};
