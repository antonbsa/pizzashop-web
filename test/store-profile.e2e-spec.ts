import { expect, test } from '@playwright/test'

test('update profile successfully', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  await page.getByRole('button', { name: 'Pizza Shop' }).click()

  const profileMenu = await page.getByRole('menuitem', {
    name: 'Perfil da loja',
  })

  await expect(profileMenu).toBeVisible()
  await profileMenu.click()

  await page.getByRole('textbox', { name: 'Nome' }).fill('Pizza Shop Updated')

  await page
    .getByRole('textbox', { name: 'Descrição' })
    .fill('Another description')

  await page.getByRole('button', { name: 'Salvar' }).click()

  await page.waitForLoadState('networkidle')

  const toast = page.getByText('Perfil atualizado com sucesso')
  await expect(toast).toBeVisible()

  const closeButton = page.getByRole('button', { name: 'Close' })
  await closeButton.click()
  await expect(closeButton).not.toBeVisible()

  await expect(
    page.getByRole('button', {
      name: 'Pizza Shop Updated',
    }),
  ).toBeVisible()
})

test('update profile with error', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  await page.getByRole('button', { name: 'Pizza Shop' }).click()

  const profileMenu = await page.getByRole('menuitem', {
    name: 'Perfil da loja',
  })

  await expect(profileMenu).toBeVisible()
  await profileMenu.click()

  await page.getByRole('textbox', { name: 'Nome' }).fill('Error')

  await page
    .getByRole('textbox', { name: 'Descrição' })
    .fill('Another description')

  await page.getByRole('button', { name: 'Salvar' }).click()

  await page.waitForLoadState('networkidle')

  const toast = page.getByText('Falha ao atualizar o perfil, tente novamente')
  await expect(toast).toBeVisible()

  await expect(page.getByRole('textbox', { name: 'Nome' })).toHaveValue(
    'Pizza Shop',
  )

  const closeButton = page.getByRole('button', { name: 'Close' })
  await closeButton.click()
  await expect(closeButton).not.toBeVisible()

  await expect(
    page.getByRole('button', {
      name: 'Pizza Shop',
    }),
  ).toBeVisible()
})
