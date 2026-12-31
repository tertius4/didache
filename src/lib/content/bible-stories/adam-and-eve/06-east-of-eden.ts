import type { Lesson, Verse } from '../../types';

const gen3_15: Verse = {
	ref: 'Genesis 3:15',
	text: 'I will put enmity between you and the woman, and between your offspring and her offspring; he shall bruise your head, and you shall bruise his heel.'
};
const gen3_23: Verse = {
	ref: 'Genesis 3:23',
	text: 'therefore the LORD God sent him out from the garden of Eden to work the ground from which he was taken.'
};
const gen3_24: Verse = {
	ref: 'Genesis 3:24',
	text: 'He drove out the man, and at the east of the garden of Eden he placed the cherubim and a flaming sword that turned every way to guard the way to the tree of life.'
};
const rev22_2: Verse = {
	ref: 'Revelation 22:2',
	text: '…also, on either side of the river, the tree of life with its twelve kinds of fruit, yielding its fruit each month. The leaves of the tree were for the healing of the nations.'
};
const john14_6: Verse = {
	ref: 'John 14:6',
	text: 'Jesus said to him, “I am the way, and the truth, and the life. No one comes to the Father except through me.”'
};

const gen3_22_23: Verse = {
	ref: 'Genesis 3:22–23',
	text: 'Then the LORD God said, “Behold, the man has become like one of us in knowing good and evil. Now, lest he reach out his hand and take also of the tree of life and eat, and live forever—” therefore the LORD God sent him out from the garden of Eden to work the ground from which he was taken.'
};
const gen2_7_3_23: Verse = {
	ref: 'Genesis 2:7–3:23',
	text: 'the LORD God formed the man of dust from the ground… The LORD God took the man and put him in the garden of Eden… And the rib that the LORD God had taken from the man he made into a woman… But the serpent said to the woman, “You will not surely die.” … she took of its fruit and ate… and he ate. … therefore the LORD God sent him out from the garden of Eden…'
};

export const lesson: Lesson = {
	id: 'east-of-eden',
	title: 'East of Eden',
	passage: 'Genesis 3:22–24',
	live: true,
	illustration: 'mountain',
	video: {
		src: '/media/bible-stories/adam-and-eve/east-of-eden/video.mp4',
		poster: '/media/bible-stories/adam-and-eve/east-of-eden/poster.webp',
		duration: '0:29'
	},
	story: [
		{
			// Genesis 3:22–23
			id: 'sent-out',
			title: 'Sent out',
			body: 'Now Adam and Eve could not stay in the garden. God sent them out to work the ground they had been taken from.',
			verse: gen3_23,
			image: '/media/bible-stories/adam-and-eve/east-of-eden/sent-out.webp'
		},
		{
			// Genesis 3:24
			id: 'the-guarded-way',
			title: 'The guarded way',
			body: 'At the east of the garden, God placed cherubim and a flaming sword that turned every way, to guard the way to the tree of life.',
			verse: gen3_24,
			image: '/media/bible-stories/adam-and-eve/east-of-eden/the-guarded-way.webp'
		},
		{
			// Genesis 3:15; Revelation 22:2
			id: 'the-way-back',
			title: 'The way back',
			body: 'The way back to God was shut. But God had made a promise. One day Jesus would open the way again, and the tree of life is waiting at the end of the Bible.',
			verse: rev22_2,
			image: '/media/bible-stories/adam-and-eve/east-of-eden/the-way-back.webp'
		}
	],
	exercises: [
		{
			id: 'a6-why-leave',
			type: 'mc',
			prompt: 'Why did Adam and Eve have to leave the garden?',
			options: [
				'The garden was too small',
				'Because they had sinned',
				'They wanted to see the world'
			],
			answer: 'Because they had sinned',
			verse: gen3_22_23
		},
		{
			id: 'a6-sword',
			type: 'fill',
			prompt: 'Complete the sentence',
			text: 'God placed the cherubim and a flaming ___ to guard the way to the tree of life.',
			options: ['sword', 'fire', 'gate'],
			answer: 'sword',
			verse: gen3_24
		},
		{
			id: 'a6-cherubim',
			type: 'truefalse',
			statement: 'The cherubim guarded the way to the tree of life.',
			answer: true,
			verse: gen3_24
		},
		{
			id: 'a6-order',
			type: 'order',
			prompt: 'Put the whole story in order',
			items: [
				'God forms Adam from the dust',
				'God puts Adam in the garden',
				'God makes Eve',
				'The serpent lies',
				'Adam and Eve eat the fruit',
				'God sends them out of the garden'
			],
			verse: gen2_7_3_23
		},
		{
			id: 'a6-opens-way',
			type: 'mc',
			prompt: 'Who opens the way back to God?',
			options: ['The cherubim', 'Adam and Eve', 'Jesus'],
			answer: 'Jesus',
			verse: john14_6
		},
		{
			id: 'a6-work-ground',
			type: 'mc',
			prompt: 'What did Adam have to do outside the garden?',
			options: ['Work the ground', 'Guard the tree of life', 'Name the animals again'],
			answer: 'Work the ground',
			verse: gen3_23
		},
		{
			id: 'a6-no-hope',
			type: 'truefalse',
			statement: 'When Adam and Eve left the garden, there was no hope left at all.',
			answer: false,
			verse: gen3_15,
			explanation:
				'God had promised a child who would crush the serpent’s head. That child is Jesus.'
		},
		{
			id: 'a6-the-way',
			type: 'fill',
			prompt: 'Complete the verse',
			text: 'Jesus said, “I am the ___, and the truth, and the life.”',
			options: ['way', 'king', 'road'],
			answer: 'way',
			verse: john14_6
		}
	]
};
