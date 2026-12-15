import { Icon } from '../Icon'
import type { CommentData } from '../data'

type CreditBarProps = {
  variant: 'post' | 'comment'
  author: string
  time: string
  community?: string
  initials?: string
  tone?: CommentData['tone']
  isOriginalPoster?: boolean
}

export function CreditBar({
  variant,
  author,
  time,
  community,
  initials,
  tone = 'moss',
  isOriginalPoster,
}: CreditBarProps) {
  const isPost = variant === 'post'
  const timestamp = (
    <>
      <span className="credit-dot" aria-hidden="true">·</span>
      <span className="credit-time">{time}</span>
    </>
  )

  return (
    <div className={`credit ${variant}-credit`}>
      <span className={`avatar avatar--${isPost ? 'community' : tone}`} aria-hidden="true">
        {isPost ? <Icon name="mountain" /> : initials}
      </span>
      {isPost ? (
        <div>
          <a className="credit-author" href="#community">{community}</a>
          <div className="credit-detail">
            <span>u/{author}</span>
            {timestamp}
          </div>
        </div>
      ) : (
        <>
          <span className="credit-author">{author}</span>
          {isOriginalPoster && <span className="author-badge">OP</span>}
          {timestamp}
        </>
      )}
    </div>
  )
}
