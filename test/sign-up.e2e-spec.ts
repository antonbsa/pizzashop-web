import { expect, test } from '@playwright/test'

test('sign up successfully', async ({ page }) => {
  await page.goto('/sign-up', { waitUntil: 'networkidle' })

  await page
    .getByRole('textbox', { name: 'Nome do Estabelecimento' })
    .fill('Pizza Shop')

  await page.getByRole('textbox', { name: 'Seu nome' }).fill('John Doe')

  await page
    .getByRole('textbox', { name: 'Seu E-mail' })
    .fill('john@example.com')

  await page.getByRole('textbox', { name: 'Seu celular' }).fill('123456789')

  await page.getByRole('button', { name: 'Finalizar cadastro' }).click()

  const toast = page.getByText('Restaurante cadastrado com sucesso')
  await expect(toast).toBeVisible()
})

test('sign up with error', async ({ page }) => {
  await page.goto('/sign-up', { waitUntil: 'networkidle' })

  await page
    .getByRole('textbox', { name: 'Nome do Estabelecimento' })
    .fill('Invalid Shop')

  await page.getByRole('textbox', { name: 'Seu nome' }).fill('John Doe')

  await page
    .getByRole('textbox', { name: 'Seu E-mail' })
    .fill('john@example.com')

  await page.getByRole('textbox', { name: 'Seu celular' }).fill('123456789')

  await page.getByRole('button', { name: 'Finalizar cadastro' }).click()

  const toast = page.getByText('Erro ao cadastrar estabelecimento')
  await expect(toast).toBeVisible()
})

test('navigate to login page', async ({ page }) => {
  await page.goto('/sign-up', { waitUntil: 'networkidle' })

  await page.getByRole('link', { name: 'Fazer login' }).click()

  await expect(page).toHaveURL('/sign-in')
})
