import { useState } from 'react'
import { Icon } from './Icon'
import type { CommentData } from './data'

type CommentTreeProps = {
  comments: CommentData[]
  onReply: (comment: CommentData) => void
}

function countReplies(comment: CommentData): number {
  return comment.replies.reduce((total, reply) => total + 1 + countReplies(reply), 0)
}

function renderComments(
  comments: CommentData[],
  onReply: CommentTreeProps['onReply'],
  collapsedIds: string[],
  onToggle: (id: string) => void,
) {
  return comments.map((comment) => {
    const isCollapsed = collapsedIds.includes(comment.id)
    const replyCount = countReplies(comment)

    return (
      <li key={comment.id} className="comment" id={comment.id}>
        <div className="credit comment-credit">
          <span className={`avatar avatar--${comment.tone}`} aria-hidden="true">
            {comment.initials}
          </span>
          <span className="credit-author">{comment.author}</span>
          {comment.isOriginalPoster && <span className="author-badge">OP</span>}
          <span className="credit-dot" aria-hidden="true">·</span>
          <span className="credit-time">{comment.time}</span>
          <button
            type="button"
            aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} comment by ${comment.author}`}
            onClick={() => onToggle(comment.id)}
            style={{
              marginInlineStart: 'auto',
              minWidth: 28,
              height: 28,
              flexShrink: 0,
              border: '1px solid var(--line)',
              borderRadius: 6,
              background: 'var(--wash)',
              lineHeight: 1,
            }}
          >
            {isCollapsed ? '+' : '−'}
          </button>
        </div>
        {isCollapsed ? (
          <p style={{ margin: '5px 0 0', color: 'var(--muted)', fontSize: 13 }}>
            {replyCount === 0 ? 'Comment hidden' : `${replyCount} ${replyCount === 1 ? 'reply' : 'replies'} hidden`}
          </p>
        ) : (
          <>
            <p className="comment-body">{comment.body}</p>
            <div className="comment-actions">
              <span>{comment.score} points</span>
              <button type="button" onClick={() => onReply(comment)}>
                <Icon name="reply" /> Reply
              </button>
            </div>
            {comment.replies.length > 0 && (
              <ol className="comment-list comment-replies" role="list">
                {renderComments(comment.replies, onReply, collapsedIds, onToggle)}
              </ol>
            )}
          </>
        )}
      </li>
    )
  })
}

export function CommentTree({ comments, onReply }: CommentTreeProps) {
  const [collapsedIds, setCollapsedIds] = useState<string[]>([])

  function toggleComment(id: string) {
    setCollapsedIds((currentIds) => currentIds.includes(id)
      ? currentIds.filter((currentId) => currentId !== id)
      : [...currentIds, id])
  }

  return (
    <ol className="comment-list" role="list">
      {renderComments(comments, onReply, collapsedIds, toggleComment)}
    </ol>
  )
}
