import type { Post } from '../data/content'
import { ArrowUpRightIcon } from './Icons'

/** Opens the post's own page when it has a full article, otherwise the external link if there is one. */
export function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  const internal = Boolean(post.body?.length)
  const href = internal ? `#/blog/${post.id}` : post.href
  const meta = [post.source, post.date].filter(Boolean).join(' · ')
  const body = (
    <>
      {post.image && (
        <div className="post-card__media">
          <img src={post.image} alt="" loading={large ? 'eager' : 'lazy'} fetchPriority={large ? 'high' : 'auto'} decoding="async" />
        </div>
      )}
      <div className="post-card__body">
        <p className="post-card__meta">
          <span>{post.category}</span>
          {meta && <span>{meta}</span>}
        </p>
        <h3 className="post-card__title">{post.title}</h3>
        <p className="post-card__excerpt">{post.excerpt}</p>
        {href && (
          <span className="post-card__read">
            {internal ? 'Read post' : (post.cta ?? 'Read article')} {internal ? <span aria-hidden="true">→</span> : <ArrowUpRightIcon />}
          </span>
        )}
      </div>
    </>
  )
  const className = `post-card${large ? ' post-card--large' : ''}`

  return href ? (
    <a className={className} href={href} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noreferrer'} data-reveal>
      {body}
    </a>
  ) : (
    <article className={className} data-reveal>
      {body}
    </article>
  )
}
