import { richText, type ContentBlock } from './rich-text'
import type { CaseStudy } from '@/types/documents/case-study'

type ProjectEntry = Pick<CaseStudy, 'slug' | 'title' | 'shortDescription' | 'image' | 'url' | 'imageGallery'> & {
  overview: ContentBlock[]
}

// Add a new entry with a unique URL slug. List featured projects first.
const projects: ProjectEntry[] = [
  {
    slug: 'krakn-down-on-data',
    title: 'Krak′n Down on Data',
    shortDescription: 'Krak’n Down on Data (KDD) is an app meant to educate users about AI data centers through gamified quizzes and rewards.',
    image: '/images/demo/zoo.jpg',
    url: '#project-gallery',
    overview: [
      'Within a group of three, I was responsible for the brand identity and user interface of the app. I used Procreate for my illustrative work, and Figma to create a prototype for KDD′s tablet version.',
      { heading: 'The Process' },
      {
    bullets: [
      'Create an accessible product for anyone in the world to use.',
      'Educate users on relevant and up-to-date information in one place.',
      'Provide enrichment for better learning and app longevity.',
    ],
  },
      { heading: 'The Outcome' },
      'This project strengthened my visual identity skills and transformed Krak’n Down on Data into an app that people can easily identify. I hope to incorporate more of my art into future branding opportunities due to the personality it gave to an otherwise tedious topic. \n \n KDD’s mascot (Krak’n Jack) also predicted the 2026 trend of tech companies turning AI agents into cute mascots to reduce consumer anxiety.'
    ],
    imageGallery: [
      { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }
    ],
  },
  {
    slug: 'make-you-understand-me',
    title: 'Make You Understand Me',
    shortDescription: 'Make You Understand Me is a 12 minute documentary made to better understand trans gender-diverse individuals and their relationship with the art they create.',
    image: '/images/demo/portal.png',
    url: '#project-gallery',
    overview: [
      'As the lead director of this film, I was responsible for recording footage, video editing, and sound design. I used an iPhone 15 for footage, and Adobe Premiere Pro for the editing.',
      { heading: 'The Process' },
            {
    bullets: [
      'Creating a general script with room for authentic improvisation.',
      'Communicating and balancing schedule conflicts with interviewees.',
      'Memorizing my tracks after my computer reset twice.',
    ],
  },
      { heading: 'The Outcome' },
      'This project (one of my favorites) got me more comfortable with using Adobe Premiere Pro, pushing through technological issues, and communicating with my interviewees on scheduling, media assets, and more.',
    ],
    imageGallery: [
    ],
  },
  {
    slug: 'select-illustrations',
    title: 'Select Illustrations',
    shortDescription: 'A storefront concept with an editorial approach to browsing.',
    image: '/images/demo/vintage.png',
    url: '#project-gallery',
    overview: [
      { heading: 'The brief' },
      'Build space for product photography and short stories about the collection.',
      { heading: 'The approach' },
      'Pair a focused collection layout with clear routes to individual items and details.',
    ],
    imageGallery: [
      { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }
    ],
  },
  {
    slug: 'modern-vintage',
    title: 'Modern Vintage',
    shortDescription: 'A storefront concept with an editorial approach to browsing.',
    image: '/images/demo/vintage.png',
    url: '#project-gallery',
    overview: [
      { heading: 'The brief' },
      'Build space for product photography and short stories about the collection.',
      { heading: 'The approach' },
      'Pair a focused collection layout with clear routes to individual items and details.',
    ],
    imageGallery: [
      { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }
    ],
  },
]

export const caseStudies: CaseStudy[] = projects.map((project) => ({
  ...project,
  _id: project.slug,
  overview: richText(project.overview),
  metaTitle: project.title,
  metaDescription: project.shortDescription,
  metaKeywords: '',
}))
