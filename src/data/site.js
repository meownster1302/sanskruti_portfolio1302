const img = (p) => `${import.meta.env.BASE_URL}images/${p}`

export const SITE = {
  behanceUrl: 'https://www.behance.net/sanskrutizankar1',
  linkedinUrl: 'https://www.linkedin.com/in/sanskruti-zankar-975195230/',
  email: 'sanskruti.zankar02@gmail.com',
  resumeUrl: `${import.meta.env.BASE_URL}Sanskruti_Resume_2026.pdf`,
  resumeFileName: 'Sanskruti_Resume_2026.pdf',
  tagline: 'Designing clear, human-centered narratives rooted in research and purpose.',
  logo: img('logomark.png'),
  fish: img('loader-fish.png'),
}

export { img }
