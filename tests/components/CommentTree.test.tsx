import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CommentTree } from '../../src/CommentTree'
import type { CommentData } from '../../src/data'

const reply: CommentData = {
  id: 'ferry-reply',
  author: 'ferryframes',
  initials: 'FF',
  tone: 'clay',
  time: '1 hr. ago',
  body: 'We took the early boat.',
  score: 4,
  isOriginalPoster: true,
  replies: [],
}

const thread: CommentData = {
  id: 'ferry-thread',
  author: 'northshorefern',
  initials: 'NF',
  tone: 'moss',
  time: '2 hr. ago',
  body: 'Which sailing did you take?',
  score: 8,
  replies: [reply],
}

describe('CommentTree', () => {
  it('renders the original poster’s reply inside its parent thread', () => {
    render(<CommentTree comments={[thread]} onReply={vi.fn()} />)

    const [parentItem] = screen.getAllByRole('listitem')
    const replyList = within(parentItem).getByRole('list')
    const replyItem = within(replyList).getByRole('listitem')

    expect(within(parentItem).queryByText(thread.body)).not.toBeNull()
    expect(within(replyItem).queryByText(reply.body)).not.toBeNull()
    expect(within(replyItem).queryByText(reply.author)).not.toBeNull()
    expect(within(replyItem).queryByText(reply.time)).not.toBeNull()
    expect(within(replyItem).queryByText('OP')).not.toBeNull()
  })

  it('passes the nested comment to the handler when its Reply button is clicked', () => {
    const onReply = vi.fn()
    render(<CommentTree comments={[thread]} onReply={onReply} />)

    const [parentItem] = screen.getAllByRole('listitem')
    const replyList = within(parentItem).getByRole('list')
    fireEvent.click(within(replyList).getByRole('button', { name: 'Reply' }))

    expect(onReply).toHaveBeenCalledTimes(1)
    expect(onReply).toHaveBeenCalledWith(expect.objectContaining({ id: reply.id }))
  })
})
