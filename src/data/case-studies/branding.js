import { slideMaker } from './slides.js'

/*
 * Branding Projects — Moxie, Shahi Mashawi, Durex, Tiger Balm. Case study for /work/branding.
 * Slides (from branding.pdf) live in public/images/case-studies/branding/. The slide
 * text is in the images, so every alt carries that text for screen readers and search.
 */
// Pages 2–14 are A3 landscape (1920×1359); the cover is 16:9.
const slide = slideMaker('branding', { height: 1359 })

const SLIDES = [
  slide('01-moxie-cover', 'Moxie Beauty logo in black on a lime yellow background.', 1080),
  slide('02-moxie-campaign', 'Moxie Beauty — a hypothetical ad shoot for the hair care brand. Campaign concept: “Wild is Natural. Be Moxie.” Let your hair echo the wild poetry of nature — free, untamed, and beautifully unique. Moxie isn’t just about hair care; it’s about breaking free from conventions, embracing every curl, and seeing your natural beauty as an extension of the living world. Wild curls. Wild spirit. Campaign photos of models with curly hair outdoors and Moxie products.'),
  slide('03-moxie-styling-and-art-direction', 'Moxie campaign images — “Nature made. Nature unleashed.” and “Untamed beauty, naturally.” Product styling and art direction were an integral part of the execution to translate the narrative visually: product shots on rocks and leaves and models in the hills.'),
  slide('04-moxie-product-catalogue', 'Product catalogue. Designed a comprehensive product catalog for Moxie, handling the project from creative art direction to final editorial layout. The catalog blends self-shot imagery, featuring model lookbooks, product application guides, and visual breakdowns of raw ingredients. By conceptualizing and capturing all photography independently, the project establishes a cohesive, high-end visual narrative that communicates both product utility and brand transparency.'),
  slide('05-moxie-catalogue-spreads', 'Moxie catalogue spreads: brand story and ingredient pages — Moxie embodies boldness, spunk and tenacity to redefine Indian hair care, with clean, high-performance formulas made for Indian hair types and weather — alongside curl close-ups, avocado and tomato ingredient photography and model lookbook pages.'),
  slide('06-shahi-mashawi-cover', 'Shahi Mashawi logo in red on a cream background above a photo of grilled kebabs and tikka.'),
  slide('07-shahi-mashawi-identity', 'Shahi Mashawi: restaurant branding — branding and packaging. Crafted the complete visual narrative for Shahi Mashawi, establishing everything from the foundational logo and color palette to its full-scale brand language. To ensure a seamless and immersive customer journey, the identity was extended across digital and physical touchpoints, including social media curation, advertising posters, bespoke packaging, custom-patterned butter paper, and menu design. Primary logo; primary font Qureah; secondary font Futura Bk BT Book; colours #ffebd4 and #ee2c3f. Poster: “Chase the next flavour. Why settle for a single flavor when the whole kingdom is on the table?” with shawarma rolls in patterned butter paper.'),
  slide('08-shahi-mashawi-menu-and-social', 'Shahi Mashawi menu and parcel bag: a red menu cover “Where fire meets flavor”, the Tandoor Special menu pages and kraft paper bags printed with the logo. Social media posts: “Bold. Buttery. Bliss.”, “Seekhing something fire?” and “Is it even a Sunday without biryani?”'),
  slide('09-durex-cover', 'Durex ad campaign — #WhatIsSexy? A Femina magazine cover “Special Feature” with a woman, carrying the campaign theme.'),
  slide('10-durex-campaign-idea', '#WhatIsSexy? The campaign uses the word “sexy” to catch attention, but changes its meaning from just physical attraction to behaviour, respect and responsibility. It asks the audience to rethink what being sexy actually means in modern relationships. Core idea: consent, respect, boundaries, emotional safety. Ad: two plates with cutlery — “Don’t cross the plate until you are invited.”'),
  slide('11-durex-personas', 'Durex campaign personas as Instagram posts: the Intern (#Permission is sexy), First Date (#Mutuality is sexy), Queer College Student (#Respect is sexy), Party Guy (#Consent is sexy) and Dating App Scroller (#BoundariesAreSexy). Each persona represents a different social situation where consent, respect or boundaries can become unclear or ignored. The campaign reframes these situations by showing that true sexiness comes from making others feel safe, respected and comfortable.'),
  slide('12-durex-ad-campaign', 'The campaign uses Durex’s playful and suggestive brand language to start a deeper conversation around consent, respect and responsible intimacy. Durex usually uses bold and witty semantics to communicate through its advertisements. As part of the ad campaign, billboards were made using props which indirectly represent the personas: a hand-print on jeans, an office desk, and a tipped red cup.'),
  slide('13-tiger-balm-cover', 'Tiger Balm redesign: a folk-art tiger paw with claw marks on a yellow background — “Unleash the Tiger Within… Tiger Balm.”'),
  slide('14-tiger-balm-packaging', 'Redesign project which reimagines Tiger Balm as a fiercely healing ointment. The packaging takes inspiration from depictions of tiger in Indian folk arts and kitsch art style. Shows the hexagonal tin, a colour palette of orange, yellow, red, lavender and green, the wraparound tiger label and posters.'),
]

export default {
  slides: SLIDES,
  sections: [],
}
