import { Comment } from './components/Comment'
import type { CommentData } from './data'

type CommentTreeProps = {
  comments: CommentData[]
  onReply: (comment: CommentData) => void
}

export function CommentTree({ comments, onReply }: CommentTreeProps) {
  return (
    <ol className="comment-list" role="list">
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} onReply={onReply} />
      ))}
    </ol>
  )
}
