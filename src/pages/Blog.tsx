import { useState } from 'react'
import { ArrowUpRightIcon } from '../components/Icons'
import { PostCard } from '../components/PostCard'
import { Label, PageHead, SectionHead } from '../components/Section'
import { POSTS, POST_CATEGORIES } from '../data/content'
import type { PostCategory } from '../data/content'
import { postsStore } from '../lib/stores'
import { NotFound } from './NotFound'

export function Blog() {
  const stored = postsStore.useItems()
  const all = postsStore.isSeeded() ? POSTS : stored
  const [category, setCategory] = useState<'All' | PostCategory>('All')
  const posts = all.filter((post) => category === 'All' || post.category === category)
  const [first, ...rest] = posts

  return (
    <>
      <PageHead label="Blog" title="Wins, press and milestones." lead="Competition results, media coverage and updates from the team." />
      <section className="section section--tight">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter by category">
            {POST_CATEGORIES.map((item) => (
              <button key={item} type="button" className={`chip${item === category ? ' is-active' : ''}`} aria-pressed={item === category} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          {first ? (
            <>
              <PostCard key={`${category}-${first.id}`} post={first} large />
              <div className="post-grid">
                {rest.map((post) => (
                  <PostCard key={`${category}-${post.id}`} post={post} />
                ))}
              </div>
            </>
          ) : (
            <p className="muted">Nothing here yet.</p>
          )}
        </div>
      </section>
    </>
  )
}

/** One post with a full article (`body`). Posts without one only exist as cards. */
export function BlogPost({ id }: { id: string }) {
  const stored = postsStore.useItems()
  const all = postsStore.isSeeded() ? POSTS : stored
  const post = all.find((item) => item.id === id)
  if (!post?.body?.length) return <NotFound />
  const more = all.filter((item) => item.id !== id).slice(0, 3)

  return (
    <article className="section section--tight">
      <div className="container">
        <a className="link-arrow link-arrow--back" href="#/blog">
          <span aria-hidden="true">←</span> All posts
        </a>
        <div className="post">
          <header className="post__head">
            <Label>{[post.category, post.date].filter(Boolean).join(' · ')}</Label>
            <h1 className="post__title">{post.title}</h1>
            <p className="post__lead">{post.excerpt}</p>
          </header>
          {post.image && <img className="post__cover" src={post.image} alt="" />}
          <div className="post__body">
            {post.body.map((block) => (
              <section key={block.heading ?? 'intro'}>
                {block.heading && <h2>{block.heading}</h2>}
                {block.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            {post.href && (
              <a className="btn btn--primary" href={post.href} target="_blank" rel="noreferrer">
                {post.cta ?? 'Read article'} <ArrowUpRightIcon />
              </a>
            )}
          </div>
        </div>
        <div className="post__more">
          <SectionHead label="Blog" title="More from Odylytics." />
          <div className="post-grid">
            {more.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
