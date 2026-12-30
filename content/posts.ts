import { site, home } from './portfolio'
import { richText, type ContentBlock } from './rich-text'
import type { Post } from '@/types/documents/post'

type PostEntry = Pick<Post, 'slug' | 'title' | 'image' | 'readTime' | 'category'> & {
  description: string
  content: ContentBlock[]
  related: string[]
}

const categories = {
  tools: { title: 'Tools', slug: 'tools' },
  process: { title: 'Process', slug: 'process' },
}

const author = { name: site.name, description: 'Independent developer', image: home.image }

// List the newest posts first. Related posts refer to slugs from this list.
const entries: PostEntry[] = [
  {
    slug: 'a-small-toolkit-for-website-projects',
    title: 'A Small Toolkit for Website Projects',
    description: 'A few tools to take a project from its first sketch to a preview.',
    image: '/images/demo/tools.png',
    readTime: 2,
    category: categories.tools,
    related: ['what-to-check-before-a-site-goes-live'],
    content: [
      'A small project usually needs a place to think, a place to write, and a reliable preview. Each tool should make a decision easier.',
      { heading: 'Start with a sketch' },
      'List the pages and sketch how a visitor might find each one. A rough outline is enough to spot missing routes early.',
      { heading: 'Work in the browser' },
      'Use the browser to test real content at different widths. Keep an eye on long headings, large images, and the order of links.',
      { heading: 'Share a preview' },
      'Give the reviewer a working URL and ask them to complete one task without guidance. Use what they do to inform the next edit.',
    ],
  },
]

const basePosts: Post[] = entries.map((entry) => ({
  _id: entry.slug,
  slug: entry.slug,
  title: entry.title,
  image: entry.image,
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
