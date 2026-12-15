import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { CommentTree } from './CommentTree'
import { Icon } from './Icon'
import { post, relatedPosts, seedComments } from './data'
import type { CommentData } from './data'

function countComments(comments: CommentData[]): number {
  return comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0)
}

function addReply(comments: CommentData[], parentId: string, reply: CommentData): CommentData[] {
  return comments.map((comment) => {
    if (comment.id === parentId) return { ...comment, replies: [...comment.replies, reply] }
    if (!comment.replies.length) return comment

    const replies = addReply(comment.replies, parentId, reply)
    return replies.some((child, index) => child !== comment.replies[index])
      ? { ...comment, replies }
      : comment
  })
}

export function App() {
  const [vote, setVote] = useState<-1 | 0 | 1>(0)
  const [comments, setComments] = useState(seedComments)
  const [replyTo, setReplyTo] = useState<CommentData | null>(null)
  const [draft, setDraft] = useState('')
  const [shareMessage, setShareMessage] = useState('')
  const composer = useRef<HTMLTextAreaElement>(null)
  const nextCommentId = useRef(1)
  const commentCount = countComments(comments)

  function startReply(comment: CommentData) {
    setReplyTo(comment)
    composer.current?.focus()
  }

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return

    const comment: CommentData = {
      id: `local-${nextCommentId.current++}`,
      author: 'guest',
      initials: 'G',
      tone: 'moss',
      time: 'Just now',
      body: draft.trim(),
      score: 1,
      replies: [],
    }
    const parentId = replyTo?.id
    setComments((current) => parentId ? addReply(current, parentId, comment) : [comment, ...current])
    setDraft('')
    setReplyTo(null)
  }

  async function sharePost() {
    const url = new URL('#post', window.location.href)
    try {
      await navigator.clipboard.writeText(url.href)
      setShareMessage('Link copied')
    } catch {
      setShareMessage('Copy the address from your browser to share this post.')
    }
  }

  return (
    <>
      <a className="skip-link" href="#post">Skip to post</a>
      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="brand" href="#top">
            <span className="brand-icon"><Icon name="mountain" /></span>
            Trailhead
          </a>
          <nav className="header-nav" aria-label="Page sections">
            <a href="#discussion">Discussion</a>
            <a href="#related">Related posts</a>
          </nav>
        </div>
      </header>

      <main className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="#community"><Icon name="compass" /> Communities</a>
          <Icon name="chevron" />
          <a href="#community">Coast Trails</a>
          <Icon name="chevron" />
          <span aria-current="page">Post</span>
        </nav>

        <div className="layout">
          <div className="main-column">
            <article className="card post" id="post" tabIndex={-1} aria-labelledby="post-title">
              <div className="credit post-credit">
                <span className="avatar avatar--community" aria-hidden="true"><Icon name="mountain" /></span>
                <div>
                  <a className="credit-author" href="#community">{post.community}</a>
                  <div className="credit-detail">
                    <span>u/{post.author}</span>
                    <span className="credit-dot" aria-hidden="true">·</span>
                    <span className="credit-time">{post.time}</span>
                  </div>
                </div>
              </div>
              <h1 id="post-title">{post.title}</h1>
              <span className="tag">{post.tag}</span>
              <p className="post-copy">{post.body}</p>
              <img className="post-image" src={post.image} alt={post.imageAlt} width="1200" height="800" />
              <div className="post-actions" aria-label="Post actions" role="group">
                <div className="vote-control" aria-label="Post voting" role="group">
                  <button type="button" aria-label="Upvote" aria-pressed={vote === 1}
                    onClick={() => setVote((current) => current === 1 ? 0 : 1)}>
                    <Icon name="up" />
                  </button>
                  <span aria-live="polite">{post.score + vote}</span>
                  <button type="button" aria-label="Downvote" aria-pressed={vote === -1}
                    onClick={() => setVote((current) => current === -1 ? 0 : -1)}>
                    <Icon name="down" />
                  </button>
                </div>
                <button className="pill" type="button" onClick={() => composer.current?.focus()}>
                  <Icon name="comment" /> <span>{commentCount} comments</span>
                </button>
                <button className="pill" type="button" onClick={sharePost}>
                  <Icon name="share" /> <span>Share</span>
                </button>
                <span className="share-status" role="status">{shareMessage}</span>
              </div>
            </article>

            <section className="card discussion" id="discussion" aria-labelledby="discussion-title">
              <div className="section-heading">
                <h2 id="discussion-title">Discussion</h2>
                <span>{commentCount} comments</span>
              </div>
              <form className="composer" onSubmit={submitComment}>
                <label htmlFor="comment-draft">
                  {replyTo ? `Replying to ${replyTo.author}` : 'Join the conversation'}
                </label>
                <textarea ref={composer} id="comment-draft" value={draft}
                  placeholder="What are your thoughts?" rows={2} maxLength={2000}
                  onChange={(event) => setDraft(event.target.value)} />
                <div className="composer-actions">
                  {replyTo && (
                    <button className="pill" type="button" onClick={() => setReplyTo(null)}>Cancel reply</button>
                  )}
                  <button className="primary-button" type="submit" disabled={!draft.trim()}>
                    {replyTo ? 'Post reply' : 'Post comment'}
                  </button>
                </div>
              </form>
              <CommentTree comments={comments} onReply={startReply} />
            </section>
          </div>

          <aside className="rail" aria-label="Community and related posts">
            <section className="card community" id="community" aria-labelledby="community-title">
              <div className="community-banner" aria-hidden="true"><Icon name="mountain" /></div>
              <div className="rail-content">
                <h2 id="community-title">{post.community}</h2>
                <p>Trail reports, trip photos, and local knowledge from the Pacific Northwest.</p>
                <div className="community-meta"><strong>24.8k</strong> members</div>
              </div>
            </section>

            <section className="ad" aria-labelledby="ad-title">
              <div className="ad-top">
                <span>Promoted</span>
                <Icon name="tent" />
              </div>
              <p className="ad-brand">Cedar &amp; Coast Supply</p>
              <h2 id="ad-title">Weather changes.<br />Plans don’t have to.</h2>
              <p>Field-tested layers for mornings that start before the sun.</p>
            </section>

            <section className="card related" id="related" aria-labelledby="related-title">
              <h2 id="related-title">More from Coast Trails</h2>
              {relatedPosts.map((item) => (
                <details key={item.slug}>
                  <summary>
                    <span className="related-category">{item.category}</span>
                    <strong>{item.title}</strong>
                    <span className="related-stats">{item.stats}</span>
                    <Icon name="chevron" />
                  </summary>
                  <p>{item.summary}</p>
                </details>
              ))}
            </section>
          </aside>
        </div>
      </main>

      <footer className="site-footer">
        <span>Trailhead</span>
        <a href="#top">Back to top <Icon name="up" /></a>
      </footer>
    </>
  )
}
