import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CreditBar } from '../../src/components/CreditBar'

describe('CreditBar', () => {
  it('renders the named community link with the post author and time', () => {
    render(<CreditBar variant="post" author="ferryframes" time="8 hr. ago" community="r/CoastTrails" />)

    const communityLink = screen.getByRole('link', { name: 'r/CoastTrails' })
    expect(communityLink.getAttribute('href')).toBe('#community')
    screen.getByText('u/ferryframes', { exact: true })
    screen.getByText('8 hr. ago', { exact: true })
  })

  it('shows the original-poster badge with the comment author and time', () => {
    render(
      <CreditBar variant="comment" author="ferryframes" time="6 hr. ago" initials="FF" isOriginalPoster />,
    )

    screen.getByText('ferryframes', { exact: true })
    screen.getByText('6 hr. ago', { exact: true })
    expect(screen.queryByText('OP', { exact: true })).not.toBeNull()
  })
})
