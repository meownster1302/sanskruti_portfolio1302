import { img } from './site.js'

// "How my Ideas take Shape" toolkit, Figma frame 321:688 (2 rows × 5).
const icon = (file, name, w) => ({ src: img(`home/icons/${file}.png`), name, w })

export const TOOLS = [
  icon('photoshop', 'Adobe Photoshop', 82),
  icon('illustrator', 'Adobe Illustrator', 83),
  icon('premiere-pro', 'Adobe Premiere Pro', 83),
  icon('after-effects', 'Adobe After Effects', 83),
  icon('miro', 'Miro', 85),
  icon('figma', 'Figma', 54),
  icon('canva', 'Canva', 55),
  icon('blender', 'Blender', 90),
  icon('claude', 'Claude', 85),
  icon('vs-code', 'Visual Studio Code', 79),
]
