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
      'Within a group of 3, I was responsible for the brand identity and user interface of the app. I used Procreate and Figma to accomplish the work below.',
      { heading: 'The Process' },
      {
    bullets: [
      'Create an accessible product for anyone in the world to use.',
      'Educate users on relevant and up-to-date information in one place.',
      'Provide enrichment for better learning and app longevity.',
    ],
  },
      { heading: 'The Outcome' },
      'Not enough people know about the mass amounts of water and energy required to power AI data centers, nor the devastation it inflicts in the area they’re built in. In order to resolve this, we must:'
    ],
    imageGallery: [
      { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }, { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }
    ],
  },
  {
    slug: 'make-you-understand-me',
    title: 'Make You Understand Me',
    shortDescription: 'Make You Understand Me is a 12 minute documentary made to better understand trans gender-diverse individuals and their relationship with the art they create. \n I used my iPhone 15 to record footage and Adobe Premiere Pro to edit.',
    image: '/images/demo/portal.png',
    url: '#project-gallery',
    overview: [
      { heading: 'The Process' },
      'Create a home for recurring features and help readers find something new to explore.',
      { heading: 'The Outcome' },
      'Use a clear reading order and a set of reusable content layouts that work at different screen widths.',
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
