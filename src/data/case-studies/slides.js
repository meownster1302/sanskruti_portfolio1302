import { img } from '../site.js'

/*
 * Helpers for slide-deck case studies. Slides are 1920px-wide images (1080 tall unless the deck says otherwise) in
 * public/images/case-studies/<project>/, each with a full-size and a -960 version.
 */
export const slideMaker = (project, { height = 1080 } = {}) => (file, alt, h = height) => ({
  height: h,
  type: 'image',
  src: img(`case-studies/${project}/${file}.webp`),
  srcSmall: img(`case-studies/${project}/${file}-960.webp`),
  alt,
})

/* An embedded frame (e.g. a Behance prototype) placed between slides. */
export const embed = ({ src, title, width, height }) => ({ type: 'embed', src, title, width, height })

/* A looping, muted video (e.g. a cover animation) shown like a slide. */
export const video = ({ src, poster, width, height, title, player, caption }) => ({ type: 'video', src, poster, width, height, title, player, caption })
