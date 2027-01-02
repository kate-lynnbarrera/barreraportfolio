import { site, home } from './portfolio'
import { richText, type ContentBlock } from './rich-text'
import type { Post } from '@/types/documents/post'

type PostEntry = Pick<Post, 'slug' | 'title' | 'image' | 'bannerImage' | 'readTime' | 'category'> & {
  description: string
  content: ContentBlock[]
  related: string[]
}

const categories = {
  tools: { title: 'Tools', slug: 'tools' },
  process: { title: 'Process', slug: 'process' },
}

const author = { name: site.name, description: 'Interactive Designer', image: home.image }

// List the newest posts first. Related posts refer to slugs from this list.
const entries: PostEntry[] = [
  {
    slug: 'creating-the-coquatrix',
    title: 'Creating the Coquatrix',
    description: 'A passion project.',
    image: '/images/demo/coquatrix-presents.png',
    bannerImage: '/images/demo/coquatrixlogo.webp',
    readTime: 2,
    category: categories.tools,
    related: [''],
    content: [
      'This upcoming project will be finalized in May 2027.',
      { heading: 'The Premise' },
      'I believe that strength lies in what we most often disregard. \n \n The Coquatrix is an interactive animatronic that celebrates the chicken (my favorite animal), encouraging people to reconsider the dynamic of which groups are traditionally seen as superior and inferior.',
      { heading: 'Implementation' },
      'This is my most experimental work, as it combines my love for storytelling, costume-making, and digital fabrication all together! To make it a reality, I have to learn new technical skills to achieve my vision. This includes:',
      {
        bullets: [
          '3D modeling parts for my suit using TinkerCad and AutoDesk Fusion.',
          'Learning circuitry within The College of New Jersey′s (TCNJ) makerspace.',
          '3D printing said parts, and creating prototypes for my designs.',
          'Modifying pre-existing tutorials (like my articulated wings) to suit the Coquatrix.',
        ],
      },

      {
        gallery: [
          {
            url: '/images/demo/kdd-assets.jpg',
            alt: 'Coquatrix bird head'
          },
          {
            url: '/images/demo/kdd-assets.jpg',
            alt: 'Coquatrix articulated wings'
          },
        ],
      },
      { heading: 'Future Goals' },
      'I plan to share my process through the delivery of short-form content, and perform the Coquatrix at TCNJ. When it′s done, it should be able to:',
      {
        bullets: [
          'Blink and stare according to proximity to people.',
          'Tilt it′s head, and open/close it′s beak.',
          'Flap it′s wings forward and back.',
        ],
      },
    ],
  },
]

const basePosts: Post[] = entries.map((entry) => ({
  _id: entry.slug,
  slug: entry.slug,
  title: entry.title,
  image: entry.image,
  bannerImage: entry.bannerImage,
  readTime: entry.readTime,
  category: entry.category,
  author,
  content: richText(entry.content),
  relatedPosts: [],
  metaTitle: entry.title,
  metaDescription: entry.description,
  metaKeywords: '',
}))

const bySlug = new Map(basePosts.map((post) => [post.slug, post]))

export const posts = basePosts.map((post, index): Post => ({
  ...post,
  relatedPosts: entries[index].related.flatMap((slug) => {
    const relatedPost = bySlug.get(slug)
    return relatedPost ? [relatedPost] : []
  }),
}))
