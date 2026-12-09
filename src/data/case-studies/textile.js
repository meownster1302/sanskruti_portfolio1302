import { img } from '../site.js'
import { slideMaker, video } from './slides.js'

/*
 * Textile Explorations — Roots of Tomorrow (Bharat Tex installation, 11 slides) and
 * the Dyes of Nature film. Slides live in public/images/case-studies/textile/;
 * their text is in the images, so each alt carries it.
 */
const slide = slideMaker('textile')

const SLIDES = [
  slide('01-cover', 'Roots of Tomorrow — a textile installation. Close-up of an embroidered fabric flower and sequinned metallic leaves on a silver vine, on black.'),
  slide('02-concept-note', 'Concept note. “The stronger the roots, the harder it is to uproot.” Based on this ancient wisdom, Roots of Tomorrow honors India’s textile past and envisions a sustainable future. This immersive mixed-media work depicts the past, present, and future interlaced via embroidery and innovation, reflecting time and tradition’s transformational power. The installation symbolizes growth and continuance with Tree of Life and Garuda symbols. Heritage textiles from India honor historical crafts and ecological processes. This layer combines historical and modern technology to highlight how innovation and tradition can coexist for sustainability. The future layer promises a greener future using traditional wisdom and technological advancements. From the front, the layers blend into one artwork, symbolizing how the past, present, and future are intertwined. Each transparent layer shows how yesterday’s wisdom informs tomorrow’s discoveries. The Tree of Life silhouette connects the levels, while the Garuda rises, symbolizing perpetual progress and innovation-based tradition. Roots of Tomorrow celebrates India’s textile heritage and futuristic advances, combining tradition and technology for a better world.'),
  slide('03-brainstorming', 'Brainstorming mind map. Theme: sustainable future — innovation with indigenous knowledge. Keywords: sustainability, indigenous knowledge, future. Branches: revival, traditional wisdom, green future, sustainance (artisans’ work, nature), circular design approach, advancement and technology, smart textiles. Aesthetics inspiration: Tree of Life (traditional depiction) with solar punk. Colours: earthy and rustic, transitioning to metallics but sustaining a hint of green.'),
  slide('04-inspiration-board', 'Inspiration board: a traditional Tree of Life painting, a mythical phoenix-like bird, a glowing tree with roots, iridescent fan-folded textiles, a golden tree emblem, a hummingbird and a glowing winged form.'),
  slide('05-mood-board', 'Mood board: layered rust-coloured fabric textures, frayed moss-covered textile, a green circuit board, red-orange brushwork, cracked bark with moss, iridescent peacock feathers and a branching root network.'),
  slide('06-motif-derivation', 'Motif derivation. For the past: the pattern is derived from the ornamentation, silhouette and wings of the Garuda, from a stone Garuda sculpture. For the present: the pattern is derived from Raja Ravi Varma’s realistic approach to the Garuda, so it shows scales and feather lines. For the future: the pattern is self-designed from the abstract essence of the Garuda and the bloom. Pencil sketches accompany each.'),
  slide('07-final-form', 'Final form: a red and black ink sketch of a Tree of Life with flowing roots, and a coloured circular composition merging the Garuda and the tree.'),
  slide('08-past-present-future-designs', 'Final designs for the three layers in circles: past (a rust and gold Garuda form), present (a sinuous grey-green bird form) and future (a pale tree with blue blooms).'),
  slide('09-past-present-future-panels', 'The three finished textile panels on black: past in rust batik-dyed fabric, present in layered green, cream and metallic fabrics, and future as a silver sequinned tree with pale blue fabric flowers.'),
  slide('10-installation', 'The installation assembled: the three transparent layers hung one behind another in a frame, blending into a single Tree of Life with the Garuda rising through it, shown from the front and at an angle.'),
  slide('11-natural-dye-details', 'Details — use of batik and resist dyeing techniques done using natural dyes like madder roots, turmeric, harda, strawberries and onion skins. Close-ups of the rust past layer, the metallic present layer and the silver future roots.'),
  video({
    src: `${import.meta.env.BASE_URL}videos/textile/dyes-of-nature.mp4`,
    poster: img('case-studies/textile/dyes-of-nature-poster.webp'),
    width: 1280,
    height: 720,
    title: 'Dyes of Nature — film of natural-dyed fabric samples: tie-dye, resist-dye and block-printed patterns in turmeric yellow, madder pink and leaf green.',
    player: true,
    caption: {
      heading: 'Dyes of Nature',
      body: 'Fabric samples coloured with natural dyes, using tie-dye, resist-dye and block-printing techniques.',
    },
  }),
]

export default {
  slides: SLIDES,
  sections: [],
}
