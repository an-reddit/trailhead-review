import { Icon } from './Icon'
import type { CommentData } from './data'

type CommentTreeProps = {
  comments: CommentData[]
  onReply: (comment: CommentData) => void
}

function renderComments(comments: CommentData[], onReply: CommentTreeProps['onReply']) {
  return comments.map((comment) => (
    <li key={comment.id} className="comment" id={comment.id}>
      <div className="credit comment-credit">
        <span className={`avatar avatar--${comment.tone}`} aria-hidden="true">
          {comment.initials}
        </span>
        <span className="credit-author">{comment.author}</span>
        {comment.isOriginalPoster && <span className="author-badge">OP</span>}
        <span className="credit-dot" aria-hidden="true">·</span>
        <span className="credit-time">{comment.time}</span>
      </div>
      <p className="comment-body">{comment.body}</p>
      <div className="comment-actions">
        <span>{comment.score} points</span>
        <button type="button" onClick={() => onReply(comment)}>
          <Icon name="reply" size="lg" /> Reply
        </button>
      </div>
      {comment.replies.length > 0 && (
        <ol className="comment-list comment-replies" role="list">
          {renderComments(comment.replies, onReply)}
        </ol>
      )}
    </li>
  ))
}

export function CommentTree({ comments, onReply }: CommentTreeProps) {
  return <ol className="comment-list" role="list">{renderComments(comments, onReply)}</ol>
}
