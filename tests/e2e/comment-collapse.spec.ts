import { expect, test } from '@playwright/test'

test.describe('Comment collapse', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('collapsing and reopening a nested thread leaves another branch visible', async ({ page }) => {
    const nestedReply = page.getByText('Saving this for the next clear Saturday. Thanks for the tip!', { exact: true })
    const otherBranch = page.getByText('You also get a nice angle from the little pier if you arrive early.', { exact: true })

    await expect(nestedReply).toBeVisible()
    await page.getByRole('button', { name: 'Collapse comment by tideline', exact: true }).click()

    await expect(page.getByText('1 reply hidden', { exact: true })).toBeVisible()
    await expect(nestedReply).toBeHidden()
    await expect(otherBranch).toBeVisible()

    await page.getByRole('button', { name: 'Expand comment by tideline', exact: true }).click()
    await expect(nestedReply).toBeVisible()
    await expect(otherBranch).toBeVisible()
  })

  test('reopening an ancestor preserves the collapse state of a nested comment', async ({ page }) => {
    const nestedReply = page.getByText('Saving this for the next clear Saturday. Thanks for the tip!', { exact: true })
    await page.getByRole('button', { name: 'Collapse comment by tideline', exact: true }).click()
    await page.getByRole('button', { name: 'Collapse comment by northshorefern', exact: true }).click()

    const expandNestedComment = page.getByRole('button', { name: 'Expand comment by tideline', exact: true })
    await expect(expandNestedComment).toBeHidden()
    await page.getByRole('button', { name: 'Expand comment by northshorefern', exact: true }).click()

    await expect(expandNestedComment).toBeVisible()
    await expect(nestedReply).toBeHidden()
  })
})
