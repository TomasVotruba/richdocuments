/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { expect, test } from '../support/fixtures/random-user.ts'

test('New file menu shows and hides the office entries', async ({ page }) => {
	await page.goto('apps/files')

	// A new user's empty folder renders a second picker in its placeholder; the list header's comes first
	const newButton = page.locator('[data-cy-upload-picker]')
		.getByRole('button', { name: 'New' })
		.first()
	const documentEntry = page.getByRole('menuitem', { name: 'Document', exact: true })

	await newButton.click()
	await expect(documentEntry).toBeVisible()

	await newButton.click()
	await expect(documentEntry).toHaveCount(0)
})
