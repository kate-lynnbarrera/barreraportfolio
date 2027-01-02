import { richText, type ContentBlock } from './rich-text'
import type { CaseStudy } from '@/types/documents/case-study'

type ProjectEntry = Pick<CaseStudy, 'slug' | 'title' | 'shortDescription' | 'image' | 'url' | 'imageGallery' | 'illustrations'> & {
  overview: ContentBlock[]
}

// Add a new entry with a unique URL slug. List featured projects first.
const projects: ProjectEntry[] = [
  {
    slug: 'krakn-down-on-data',
    title: 'Krak′n Down on Data',
    shortDescription: 'Krak’n Down on Data (KDD) is an app meant to educate users about AI data centers through gamified quizzes and rewards.',
    image: '/images/demo/kdd-landing.png',
    url: '#project-gallery',
    overview: [
      'Within a group of three, I was responsible for the brand identity and user interface of the app. I used Procreate for my illustrative work, and Figma to create a prototype for KDD′s tablet version.',
      { heading: 'The Objective' },
      {
    bullets: [
      'Create an accessible product for anyone in the world to use.',
      'Educate users on relevant and up-to-date information in one place.',
      'Provide enrichment for better learning and app longevity.',
    ],
      },
      { heading: 'The Outcome' },
      'Krak’n Down on Data became an app that people can easily identify and approach due to its bold and playful visual identity. I hope to incorporate more of my art into future branding opportunities due to the personality it gave to an otherwise tedious topic. \n \n Fun Fact: KDD’s mascot (Krak’n Jack) also predicted the 2026 trend of tech companies turning AI agents into cute mascots to reduce consumer anxiety.'
    ],
    imageGallery: [
      { url: '/images/demo/kdd-homepage.jpg', alt: 'KDD′s homepage.' }, 
      { url: '/images/demo/kdd-notif-view.png', alt: 'KDD′s homepage page with a notification pop-up.' }, 
      { url: '/images/demo/kdd-map.jpg', alt: 'KDD′s map of regions populated with AI data centers.' }, 
      { url: '/images/demo/kdd-cali-page.jpg', alt: 'KDD map information.' }, 
      { url: '/images/demo/kdd-assets.jpg', alt: 'KDD′s illustrative assets' }, 
      { url: '/images/demo/kdd-dressup.jpg', alt: 'KDD dress-up page made for decorating the mascot; Krak′n Jack.' },
      { url: '/images/demo/kdd-style-1.jpg', alt: 'KDD assets for the dress-up page.' },
      { url: '/images/demo/kdd-style-2.jpg', alt: 'KDD assets for icons, along with KDD′s color scheme.' },
    ],
  },
  {
    slug: 'make-you-understand-me',
    title: 'Make You Understand Me',
    shortDescription: 'Make You Understand Me is a 12 minute documentary made to better understand trans gender-diverse individuals and their relationship with the art they create.',
    image: '/images/demo/myum-video-track.png',
    url: 'https://youtu.be/QpHGjJo30MU?si=hXbA5r_2A8ZBKaFH',
    overview: [
      'As the lead director of this film, I was responsible for recording footage, video editing, and sound design. I used an iPhone 15 for footage, and Adobe Premiere Pro for the editing.',
      { heading: 'The Process' },
            {
    bullets: [
      'In-depth research through peer-reviewed sources and current news.',
      'Creating a general script with room for authentic improvisation.',
      'Communicating and balancing schedule conflicts with interviewees.',
      'Memorizing my video tracks after my computer reset twice!',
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
    shortDescription: 'A compilation of my 2D illustrative work.',
    image: '/images/demo/algernon-ward.png',
    url: '#project-gallery',
    overview: [
      { heading: 'Algernon "Algie" Ward' },
      '',
    ],
    imageGallery: [
     { url: '/images/demo/zoo-detail.webp', alt: 'Additional screen from the zoo website concept' }
    ],
      illustrations: [
    {
      url: '/images/demo/algernon-ward.png',
      alt: 'Description of the artwork',
      title: 'Algernon "Algie" Ward',
      description: 'A commemorative piece for the Trentonian historical reenactor responsible for educating the public on Black men who served in several historical wars within the United States. In my portrait, I aimed to celebrate his lasting influence on the Trenton community as someone who was passionate and benevolent.',
      width: 2000,
      height: 1500
    },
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
