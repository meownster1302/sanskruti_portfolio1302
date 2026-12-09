import { img } from '../site.js'
import { slideMaker, video } from './slides.js'

/*
 * Shekru — a Devanagari typeface. Case study for /work/shekru.
 * Cover animation: public/videos/shekru-cover.mp4 (poster in images/case-studies/shekru/).
 * Slides live in public/images/case-studies/shekru/.
 */
const slide = slideMaker('shekru')

const SLIDES = [
  video({
    src: `${import.meta.env.BASE_URL}videos/shekru-cover.mp4`,
    poster: img('case-studies/shekru/cover-poster.webp'),
    width: 1600,
    height: 800,
    title: 'Shekru cover animation: giant squirrels run along forest branches that spell शेकरू (Shekru) in Devanagari.',
  }),
  slide('01-vowels', 'Shekru typeface — Devanagari vowels अ to अः drawn as red-and-black giant Malabar squirrels with bushy tails, wrapped around twig strokes, beside a pencil sketch of squirrels on a branch.'),
  slide('02-vowel-signs', 'Shekru typeface — vowel signs (matras) on twig headlines, each formed by a squirrel or its tail, beside a sketch of a squirrel hanging upside down from a branch.'),
  slide('03-consonants-ka-to-na', 'Shekru typeface — Devanagari consonants क to न formed by squirrels and their curled tails, beside pencil sketches of squirrels in a tree.'),
  slide('04-consonants-pa-to-ksha', 'Shekru typeface — Devanagari consonants प to ज्ञ formed by squirrels and their tails, beside a sketch of a squirrel with its long tail hanging from a branch.'),
  slide('05-shekru-wordmark', 'The word शेकरू (Shekru) set in the Shekru typeface: squirrels hang from and leap along the twig letters, framed by sketched tree branches on a yellow background.'),
]

export default {
  behanceUrl: 'https://www.behance.net/gallery/237113373/Shekru-A-typeface-design-project',
  intro: [
    'SHEKRU is a Devnagri typeface inspired by the giant Malabar squirrels found hidden in the trees of the Sahyadri hills. It’s also Maharashtra’s state animal, which is now vulnerable due to a decline in its habitat. The font aims to be a tool for awareness and inspire conservation and care.',
    'The font captures the giant squirrel’s lifestyle, agility, and cute furry tail that grabs attention.',
  ],
  slides: SLIDES,
  sections: [],
}
