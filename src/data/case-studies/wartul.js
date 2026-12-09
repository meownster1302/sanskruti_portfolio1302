import { slideMaker } from './slides.js'

/*
 * Wartul — Where Warli is Understood. Case study for /work/wartul.
 * Slides live in public/images/case-studies/wartul/. The slide text is in the
 * images, so every alt carries that text for screen readers and search engines.
 * To add, remove or reorder slides, edit SLIDES below.
 */
const slide = slideMaker('wartul')

const SLIDES = [
  slide('01-cover', 'Wartul — Where Warli is understood. A hand on a laptop showing the Wartul website: a circular Warli “Seed of Life” spiral with figures on a mud-brown background. Role: Research, UX and UI Development, Storytelling.'),
  slide('02-look-beyond-the-lines', 'Look beyond the lines. Wartul is a learn-first system: a tactile Warli kit for children, extended into a hand-illustrated web platform where motif meanings and artisan stories come before any purchase. Role: Research, UI and UX Design, Illustration. Category: Website Design. Tools: Figma, Miro, Procreate, Photoshop. Year: 2025.'),
  slide('03-context', 'Context — defining the problem statement. Warli’s simple, geometric look has made it easy to replicate, and rapid commercialization is separating the art from its ritualistic meaning, which can hurt the community it belongs to. “How might we help people understand the meaning behind Warli before they replicate or buy it?” Industry: Art and Craft. Location: Maharashtra. Design services: Website Design.'),
  slide('04-warli-tradition-and-materials', 'Left: Traditional Warli Lagnachauk, two women painting a red wall with white motifs. Right: Materials and contemporary adaptation by artisans — cowdung mixture, scrap cloth, scissors, brushes, rice water mixture, poster paint and a finished Warli painting on cloth.'),
  slide('05-strategy-and-audience', 'Strategy and target audience. Audience — Children: reach people early, while they are forming their relationship with the craft. Principle — Learn first, then own: context comes before creation and before purchase. Theme — Nature and Cycles: Warli philosophy is rooted in cycles, which gave the project its name, Vartul (the full circle).'),
  slide('06-vanvaani-booklet', 'Vanvaani — Stories of the Forest. The booklet in the kit is interactive and fun to use. It includes information about traditional Warli motifs and their meanings, along with practice sheets and simple activities to help you learn by doing. Contents of the book: introduction to Warli tribe and art; materials and how to use them; practice sheet for basic strokes; houses of Warli; farming; festivals; trees; animals; gods; spot the motifs.'),
  slide('07-contents-of-the-kit', 'Contents of the kit. Illustrated steps: 1 Explore — open the kit and check the materials: rice powder, rag cloth, bamboo sticks, a measuring cup, a manual and an incomplete canvas. 2 Mix paint — combine 2 tbsp rice flour with 1 tbsp water and a dollop of poster paint. 3 Test it on scrap. 4 Practice Warli shapes in the booklet. 5 Paint the canvas. 6 Display it. Tip: keep the bamboo stick in water to keep it soft. Renders of the green kit box with its contents.'),
  slide('08-sitemap', 'Sitemap of the Wartul website. Home: landing page, about the place (Dahanu), history and origin, tools and materials, themes. Motif library: animals, birds, instruments, trees, human forms, chauk, objects of significance, gods, landscapes. Paintings: Vanvaani, Sagarvaani and Aakashvaani, each with painting options and animated motifs with artisan notes. Store: kit purchase, product listing, product detail, buy, payment, checkout, and about the artist with an artisan profile card. About us.'),
  slide('09-visual-identity', 'Visual identity. The logo is made from a combination of dots and dashes, preserving the nature in which it is drawn. The name stems from the Warli philosophy that everything in nature works in cycles. Header font: Love Ya Like a Sister. Body text: Andika. Colour palette: #4E2D21, #FFFBE5, #ECE7E8, #5DADE2, #71CD23.'),
  slide('10-design-system-components', 'Design systems: hand-textured input fields and cards, quantity steppers, “Add to Basket” and “More Info” buttons in default and pressed states. Custom vectors. Language: using “basket” instead of “cart” or “bag”.'),
  slide('11-design-system-footer-navbar', 'Design systems: the footer with the Wartul logo, site links and social links, and the navigation bar with Home, Motif Library, Paintings, Store, About us and a code search field, with its states.'),
  slide('12-home', 'Home: landing page, about the place (Dahanu), history and origin, tools and materials, and themes. Screens show the Seed of Life landing page, History & Origin, Tools, and the ten-step Process to create a Warli painting.'),
  slide('13-motif-library', 'Motif library: categories for animals, birds, instruments, trees, human forms, chauk, objects of significance, gods and landscapes. Screens show the anthill-style category map and motif detail views such as Cow and Waghoba with their meanings.'),
  slide('14-paintings', 'Paintings: Vanvaani, Sagarvaani and Aakashvaani, each leading to forest, sea or sky paintings with animated motifs and the artisan’s note. Screens show the Vanvaani gallery and the Aranya painting page with motifs used, significance and the artisan.'),
  slide('15-store', 'Store: kit purchase for Vanvaani, Sagarvaani and Aakashvaani, product listing, product detail, buy option, payment and checkout, plus about the artist and the artisan profile card with details, works and achievements. Screens show the painting listing, the Warli Painting Kit – Vanvaani product page and an artisan profile.'),
  slide('16-key-learnings', 'Key learnings. 1 Let the craft shape the interface: drawing the interaction from Warli’s own story, like following the ants to their anthill, made the design feel native to the craft and not decorated with it. 2 Restraint carries meaning: one content colour, a mud-wall texture and green only for interaction kept the interface quiet and let the hand-illustrated work lead. 3 Sequence is a design decision: placing context before the purchase option made the website teach first and sell last. 4 A physical prototype can set digital principles: starting with a tactile kit for children shaped the learn-first principle that later guided the web platform.'),
]

export default {
  behanceUrl: 'https://www.behance.net/gallery/258778837/Wartul-Where-Warli-is-Understood',
  slides: SLIDES,
  sections: [],
}
