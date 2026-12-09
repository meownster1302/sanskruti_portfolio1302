import { img } from '../site.js'

/*
 * Illustrations and Animations — shown as an exhibition wall at /work/illustrations.
 * Each piece: kind 'image' | 'video', its pixel size, a short wall-label title and
 * medium, alt text, and `span` — how many of the 12 wall columns it takes on desktop
 * (`start` optionally offsets it). Pieces in a row hang on a shared centre line.
 * Titles are working wall labels: rename freely.
 */
const dir = 'case-studies/illustrations'
const image = (file, width, height, title, alt, span, start) => ({
  kind: 'image', src: img(`${dir}/${file}.webp`), srcSmall: img(`${dir}/${file}-960.webp`),
  width, height, title, medium: 'Digital painting', alt, span, start,
})
const video = (file, width, height, title, alt, span, start) => ({
  kind: 'video', src: `${import.meta.env.BASE_URL}videos/illustrations/${file}.mp4`, poster: img(`${dir}/${file}-poster.webp`),
  width, height, title, medium: 'Animation', alt, span, start,
})

const GALLERY = [
  image('net-fishing', 1900, 892, 'Casting the Net',
    'Painted scene of a boy in red shorts standing in a green stream, casting a white fishing net that opens like a cloud in front of tall windswept reeds.', 12),
  video('dancer', 1080, 1528, 'The Dancer',
    'Animated illustration of a dancer in a pleated yellow costume, hand raised to her face, against a swirling violet pattern.', 4),
  video('birdie', 1600, 900, 'Up in the Branches',
    'Animated illustration of a girl in a green dress and blue boots lying along a tree branch reading, as a pink bird flutters overhead above an open field.', 8),
  image('tigers', 1500, 704, 'Two Tigers',
    'Painting seen from above of two tigers swimming in circling green water, their striped bodies curving towards each other.', 7),
  image('portrait-studies', 2000, 2000, 'Portrait Studies',
    'Six painted portrait studies on a mint background: a woman with cherry earrings, a young man with orange hair, a woman in a blue hood, a woman with dark hair, a woman in a maroon shawl with her hand at her chin, and an older man with a white moustache.', 5),
  video('rider', 1600, 900, 'Night Rider',
    'Animated illustration of a rider in a visor on a magenta motorbike speeding through a dark violet night.', 6),
  image('flower-pickers', 1500, 704, 'Flower Pickers',
    'Painting of two women in saris bending to pick orange flowers in a tall, misty green meadow.', 6),
  video('sailor', 1600, 900, 'Off to Sea',
    'Animation of a bearded sailor with a red cap and a sack over his shoulder walking past cliffs and trees to a ship waiting at the shore.', 12),
  image('moonlit-river', 1900, 892, 'Lantern by the River',
    'Painting of a figure holding a glowing lantern by a river between violet and pink cliffs under two pale moons, with long-necked birds on the water.', 10, 2),
]

export default {
  gallery: GALLERY,
  sections: [],
}
