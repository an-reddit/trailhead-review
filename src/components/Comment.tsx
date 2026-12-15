import { Icon } from '../Icon'
import type { CommentData } from '../data'
import { CreditBar } from './CreditBar'

type CommentProps = {
  comment: CommentData
  onReply: (comment: CommentData) => void
}

export function Comment({ comment, onReply }: CommentProps) {
  return (
    <li className="comment" id={comment.id}>
      <CreditBar variant="comment" {...comment} />
      <p className="comment-body">{comment.body}</p>
      <div className="comment-actions">
        <span>{comment.score} points</span>
        <button type="button" onClick={() => onReply(comment)}>
          <Icon name="reply" /> Reply
        </button>
      </div>
      {comment.replies.length > 0 && (
        <ol className="comment-list comment-replies" role="list">
          {comment.replies.map((reply) => (
            <Comment key={reply.id} comment={reply} onReply={onReply} />
          ))}
        </ol>
      )}
    </li>
  )
}
