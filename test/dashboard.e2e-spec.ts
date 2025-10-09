import { expect, test } from '@playwright/test'

test('display month revenue metrics', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  const ordersCard = await page.getByText(
    'Receita total (mês)R$ 50,00+10% em relação ao mês',
  )
  await expect(ordersCard.getByText('R$ 50,00')).toBeVisible()
  await expect(ordersCard.getByText('+10% em relação ao mês')).toBeVisible()
})

test('display month orders amount metrics', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  const ordersCard = await page.getByText(
    'Pedidos (mês)200-5% em relação ao mês anterior',
  )
  await expect(ordersCard.getByText('200', { exact: true })).toBeVisible()
  await expect(
    ordersCard.getByText('-5% em relação ao mês anterior'),
  ).toBeVisible()
})

test('display day orders amount metrics', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  const ordersCard = await page.getByText('Pedidos (dia)20-5% em relação')
  await expect(ordersCard.getByText('20', { exact: true })).toBeVisible()
  await expect(ordersCard.getByText('-5% em relação a ontem')).toBeVisible()
})

test('display month canceled orders amount metrics', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  const ordersCard = await page.getByText(
    'Cancelamentos (mês)5+-5% em relação ao mês anterior',
  )
  await expect(ordersCard.getByText('5', { exact: true })).toBeVisible()
  await expect(
    ordersCard.getByText('-5% em relação ao mês anterior'),
  ).toBeVisible()
})
