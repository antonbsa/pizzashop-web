import { http, HttpResponse } from 'msw'

import type { GetPopularProductsResponse } from '../get-popular-products'

export const getPopularProductsMock = http.get<
  never,
  never,
  GetPopularProductsResponse
>('/metrics/popular-products', () => {
  return HttpResponse.json([
    { product: 'Pizza de Calabresa', amount: 120 },
    { product: 'Pizza de Mussarela', amount: 80 },
    { product: 'Pizza de Quatro Queijos', amount: 50 },
  ])
})
