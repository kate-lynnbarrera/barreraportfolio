// Replace the example copy and images in this file. Image paths start at public/.
export const site = {
  name: 'Barrera',
  title: 'Kate-Lynn Barrera | Interactive Designer',
  description: 'Selected website and app projects by an independent designer.',
  email: 'kkbdesigner2005@gmail.com',
  socialImage: '/images/og.png',
  // Optional. GitHub Actions supplies this URL when deployed to GitHub Pages.
  url: '',
}

export const home = {
  heading: 'Welcome!',
  paragraph: 'My name is Kate-Lynn Barrera. I’m an interactive designer based in Brick, NJ with a passion for creative leadership, storytelling through flexible mediums, and socially conscious work.',
  image: '/images/demo/coquatrixlogo.webp',
  imageAlt: 'A drawing of the Coquatrix',
  btnText: 'View Projects',
  btnDestination: '/projects',
}

export const navigation = [
  { title: 'My Projects', link: '/projects' },
  { title: 'Blog', link: '/blog' },
]

export const footer = {
  tagline: 'An interactive designer with a focus on socially conscious work.',
  socials: [
    { title: 'Email', link: `mailto:${site.email}` }, { title: 'LinkedIn', link: `https://www.linkedin.com/in/kate-lynn-barrera-35430736a/` }
  ],
  copyright: `© ${site.name}`,
  // Optional HTTPS endpoint from a newsletter service that accepts an email field.
  newsletterAction: '',
  newsletterTitle: 'Subscribe to my newsletter',
  newsletterPlaceholder: 'Your email',
}

export const bottomBar = {
  enabled: true,
  message: 'Portfolio starter',
  link: 'https://github.com/jamesreaco/next-sanity-theme',
  linkText: 'Original theme',
  linkColor: '#237F8F',
}

export const pageCopy = {
  caseStudies: { heading: 'Projects' },
  blog: { heading: 'Blog' },
  contact: { heading: 'Contact' },
  privacy: {
    heading: 'Privacy Policy',
    paragraphs: [
      'This is sample text. Replace it with information about how your published site handles visitor data.',
    ],
  },
  terms: {
    heading: 'Terms',
    paragraphs: [
      'This is sample text. Replace it with terms for your published site, or remove the link from the footer.',
    ],
  },
}
