import nook from './case-studies/nook.js'
import wartul from './case-studies/wartul.js'
import shekru from './case-studies/shekru.js'
import branding from './case-studies/branding.js'
import illustrations from './case-studies/illustrations.js'
import textile from './case-studies/textile.js'
import { img } from './site.js'

/**
 * Homepage project cards, in grid order (left → right, top → bottom).
 * `slug` drives the case-study route: /work/:slug.
 * `items` render as a dot-separated list; `description` as a single line.
 */
export const PROJECTS = [
  {
    slug: 'wartul',
    title: 'Where Warli is Understood',
    items: ['Wartul'],
    meta: 'Research | UI and UX Design | Web Design',
    image: img('home/projects/wartul.webp'),
    alt: 'Wartul website open on a laptop, showing a Warli-style spiral illustration',
    caseStudy: wartul,
  },
  {
    slug: 'nook',
    title: 'Explore Local Events',
    items: ['Nook'],
    meta: 'Mobile App | UI Development | AR Marketing',
    image: img('home/projects/nook.webp'),
    alt: 'Hand holding a phone with the Nook app splash screen',
    caseStudy: nook,
  },
  {
    slug: 'shekru',
    title: 'Typeface Design',
    items: ['Shekru'],
    meta: 'Wildlife Conservation Awareness',
    image: img('home/projects/shekru.webp'),
    alt: 'Devanagari lettering of “Shekru” formed by illustrated giant squirrels',
    caseStudy: shekru,
  },
  {
    slug: 'branding',
    title: 'Branding Projects',
    items: ['Moxie', 'Shahi Mashawi', 'Durex', 'Tiger Balm'],
    meta: 'Compilation of Branding Projects',
    image: img('home/projects/branding.webp'),
    alt: 'Moxie Beauty product shoot: portrait in sunlight against foliage',
    caseStudy: branding,
  },
  {
    slug: 'textile',
    title: 'Textile Explorations',
    items: ['Roots of Tomorrow', 'Dyes of Nature'],
    meta: 'Exploring Textile design as Minor Subject',
    image: img('home/projects/textile.webp'),
    alt: 'Roots of Tomorrow textile installation: fabric flower and metallic leaves on black',
    caseStudy: textile,
  },
  {
    slug: 'illustrations',
    title: 'Illustrations and Animations',
    description: 'An Art Gallery of my illustrations and Animations',
    meta: 'Exploring digital art',
    image: img('home/projects/illustrations.webp'),
    alt: 'Painted illustration of two tigers swimming in green water',
    caseStudy: illustrations,
  },
]

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug)
