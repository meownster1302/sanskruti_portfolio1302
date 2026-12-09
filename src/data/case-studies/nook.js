import { slideMaker } from './slides.js'

/*
 * Nook — Explore Local Events. Case study for /work/nook.
 * Slides live in public/images/case-studies/nook/. The slide text is in the
 * images, so every alt carries that text for screen readers and search engines.
 * To add, remove or reorder slides, edit SLIDES below.
 */
const slide = slideMaker('nook')

const SLIDES = [
  slide('01-cover', 'Product Design — “Your weekend, figured out!” Nook. A phone home screen shows the Nook app icon, a lime blob mascot with eyes on a blue tile.'),
  slide('02-ui-ux-design', 'UI-UX Design: Weekend Gateaway Planner to Mobile App. A hand holds a phone showing the Nook splash screen, “Your city, beyond the familiar”. Find local events, 2026.'),
  slide('03-overview', 'A local event discovery and hosting app. Discover niche local events and experiences happening around you. Get a glimpse of events through a visual feed. You can also host your own events, making it easier to bring local communities together. Role: Research, UI and UX Design. Category: Product Design. Tools: Figma, Miro, Claude. Year: 2026.'),
  slide('04-weekend-companion', 'Nook is your weekend get-away discovery companion. Find experiences that match your interests and mood. Plan exciting weekends with your friends, minus the endless searching. Host your own events and bring like-minded people together. A hand holds a phone showing the “What are you into lately?” interest picker.'),
  slide('05-context', 'Context — defining the problem statement. College students and young professionals seek meaningful offline weekend experiences to relax, learn and connect with loved ones. However, events are scattered across social media, making discovery difficult. Independent hosts also struggle with visibility, registrations and payments. This creates a gap between people seeking experiences and those creating them. Industry: Hyperlocal Event-Tech Platform. Location: Metro Cities of India. Design services: UI-UX Mobile App Design.'),
  slide('06-defining-needs', 'Defining Nook’s need. Event discoverability: finding niche local events is difficult when information is scattered across platforms. Decision-making anxiety: lack of a clear preview makes it harder to choose experiences confidently. Social planning: coordinating weekend activities that suit everyone’s interests and availability is challenging. Host visibility and management: independent hosts struggle with reaching audiences, managing registrations and collecting payments.'),
  slide('07-survey', 'Survey — mapping the demand. “Are you bored on weekends?” Survey of 48 young urban adults wanting novelty but stuck in routine. 100% wish for more hobby time, about 90% fall back into routine, 88% say people make it memorable. Most respondents are 18–25, students, in urban areas. What holds them back: costs too much 63%, too far away 58%, no one to go with 31%, unsure what it is like 27%, lack of time 25%. Ideas come mainly from Instagram and social media (88%). Takeaway: people want social, creative, new weekends; cost, distance and planning friction pull them back to routine.'),
  slide('08-user-personas', 'User personas. The Experience Seeker: Aanya Mehta, consumer, 21, college student, Mumbai — “I want to try new things, meet interesting people and make the most of my weekends without spending too much.” The Independent Creator: Rhea Kapoor, workshop host, 32, independent ceramic artist, Mumbai — “I want more people to discover my workshops without spending all my time managing bookings and responding to enquiries.”'),
  slide('09-initial-brainstorming', 'Initial brainstorming: a hand-drawn site map of the Nook mobile app (Home branching to Explore, Reel and Profile) and a sketch of the home screen layout with location, banner, category circles, “Events around you” cards and a bottom navigation bar.'),
  slide('10-visual-identity', 'Visual identity. The mascot is an abstract, blob-like character with soft contours and oversized eyes, creating a playful, curious and approachable personality. Its fluid form feels welcoming and adaptable, reflecting Nook’s spirit of spontaneous discovery. Colour palette of blue, hot pink, lime, lavender and blush. Typography: Bricolage Grotesque for titles, Inter for body text.'),
  slide('11-low-fidelity-screens', 'Low fidelity screens: intro, sign up, location, category selection, profile and edit profile, followed by the booking flow — select venue, select ticket, summary, and payment successful or payment failed states.'),
  slide('12-components-and-assets', 'Components and assets: a line icon set, 3D category icons for pottery, baking, flowers, crafts, skating, sneakers, games and painting, toggle switches, like buttons, glossy “Confirm location” and “View my ticket” buttons, and a curved bottom navigation bar.'),
  slide('13-final-screens', 'Final screens: the welcome screen “Find your thing, right around the corner”, the interest picker “What are you into lately?”, the home feed with “Browse by vibe” categories, the Coffee & Clay pottery event page, and a full-screen video feed with a “Book · ₹899” button.'),
  slide('14-thank-you', 'Thank you!'),
]

export default {
  behanceUrl: 'https://www.behance.net/gallery/259209805/Nook-Local-Event-Explorer',
  slides: SLIDES,
  sections: [],
}
