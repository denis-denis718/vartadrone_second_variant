import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'

// Placeholder blog posts
const blogPosts = [
  {
    id: '1',
    slug: 'future-of-fpv-drones',
    title: 'The Future of FPV Drones in Modern Warfare',
    excerpt: 'How first-person view drones are changing the battlefield and what advancements we can expect in the coming years.',
    category: 'Technology',
    date: '2024-12-15',
    readTime: 5,
  },
  {
    id: '2',
    slug: 'nato-standards-drones',
    title: 'Understanding NATO Standards for Military Drones',
    excerpt: 'A comprehensive guide to the quality and safety standards that define military-grade drone systems.',
    category: 'Industry',
    date: '2024-12-10',
    readTime: 8,
  },
  {
    id: '3',
    slug: 'drone-maintenance-tips',
    title: 'Essential Maintenance Tips for Combat Drones',
    excerpt: 'Keep your drone systems in peak condition with these maintenance best practices from our engineering team.',
    category: 'Guides',
    date: '2024-12-05',
    readTime: 6,
  },
]

/**
 * Blog listing page
 */
function Blog() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-24"
    >
      {/* Hero */}
      <section className="bg-neutral-950 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary-500">
              News & Insights
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Latest <span className="text-gradient">Updates</span>
            </h1>
            <p className="text-lg text-neutral-400">
              Stay informed with the latest news, technology insights, and updates
              from the world of military drone systems.
            </p>
          </div>
        </Container>
      </section>

      {/* Blog posts */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={staggerItem}
                className="group"
              >
                <a href={`/blog/${post.slug}`} className="block h-full">
                  <div className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:border-primary-500/30 hover:shadow-glow-sm">
                    {/* Category */}
                    <span className="mb-4 inline-block rounded-full bg-primary-500/20 px-3 py-1 text-xs font-medium text-primary-400">
                      {post.category}
                    </span>

                    {/* Title */}
                    <h2 className="mb-3 font-display text-xl font-bold text-white group-hover:text-primary-400">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="mb-4 text-sm text-neutral-400">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-neutral-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime} min read
                      </span>
                    </div>

                    {/* Read more */}
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-500 group-hover:text-primary-400">
                      Read More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      <div className="h-12" />
    </motion.div>
  )
}

export default Blog
