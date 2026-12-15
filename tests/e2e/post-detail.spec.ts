import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('opens the image post and reveals a related discussion', async ({ page }) => {
  const post = page.getByRole('article', { name: 'Caught the first ferry to Bowen. It looked like another planet.' })
  const image = post.getByRole('img', { name: /white passenger ferry crosses misty blue water/ })
  const discussion = page.getByRole('region', { name: 'Discussion', exact: true })
  const promotion = page.getByRole('region', { name: /Weather changes/ })
  const related = page.getByRole('region', { name: 'More from Coast Trails' })
  const preview = related.getByText(/We left from the ferry terminal/)

  await expect(image).toBeVisible()
  await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await expect(discussion.getByText('8 comments', { exact: true })).toBeVisible()
  await expect(promotion.getByText('Promoted', { exact: true })).toBeVisible()

  await expect(preview).toBeHidden()
  await related.getByText('A morning loop from Snug Cove to Killarney Lake', { exact: true }).click()
  await expect(preview).toBeVisible()
})

test('switches a post vote and clears it when toggled again', async ({ page }) => {
  const voting = page.getByRole('group', { name: 'Post voting' })
  const upvote = voting.getByRole('button', { name: 'Upvote' })
  const downvote = voting.getByRole('button', { name: 'Downvote' })
  const score = voting.locator('[aria-live="polite"]')

  await expect(score).toHaveText('128')
  await upvote.click()
  await expect(upvote).toHaveAttribute('aria-pressed', 'true')
  await expect(score).toHaveText('129')

  await downvote.click()
  await expect(upvote).toHaveAttribute('aria-pressed', 'false')
  await expect(downvote).toHaveAttribute('aria-pressed', 'true')
  await expect(score).toHaveText('127')

  await downvote.click()
  await expect(downvote).toHaveAttribute('aria-pressed', 'false')
  await expect(score).toHaveText('128')
})

test('adds a top-level comment and updates the discussion count', async ({ page }) => {
  const discussion = page.getByRole('region', { name: 'Discussion', exact: true })
  const composer = discussion.getByRole('textbox', { name: 'Join the conversation' })
  const submit = discussion.getByRole('button', { name: 'Post comment' })
  const topLevelComments = discussion.getByRole('list').first().locator(':scope > li')
  const message = 'I will try the first sailing next weekend.'

  await expect(submit).toBeDisabled()
  await page.getByRole('button', { name: '8 comments', exact: true }).click()
  await expect(composer).toBeFocused()
  await composer.fill(message)
  await submit.click()

  await expect(topLevelComments).toHaveCount(4)
  await expect(topLevelComments.first().getByText(message, { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: '9 comments', exact: true })).toBeVisible()
  await expect(composer).toHaveValue('')
})

test('adds a reply under the selected deeply nested comment', async ({ page }) => {
  const discussion = page.getByRole('region', { name: 'Discussion', exact: true })
  const parent = discussion.getByText('mapandmug', { exact: true }).locator('xpath=ancestor::li[1]')
  const message = 'I will bring a camera next time.'

  await parent.getByRole('button', { name: 'Reply', exact: true }).click()
  await discussion.getByRole('textbox', { name: 'Replying to mapandmug' }).fill(message)
  await discussion.getByRole('button', { name: 'Post reply' }).click()

  const reply = parent.getByRole('listitem').filter({ hasText: message })
  await expect(reply.getByText(message, { exact: true })).toBeVisible()
  await expect(reply.getByText('guest', { exact: true })).toBeVisible()
  await expect(discussion.getByRole('textbox', { name: 'Join the conversation' })).toHaveValue('')
})
