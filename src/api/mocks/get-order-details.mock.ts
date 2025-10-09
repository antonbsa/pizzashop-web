import { http, HttpResponse } from 'msw'

import type {
  GetOrderDetailsParams,
  GetOrderDetailsResponse,
} from '../get-order-details'

export const getOrdersDetailsMock = http.get<
  GetOrderDetailsParams,
  never,
  GetOrderDetailsResponse
>('/orders/:orderId', ({ params }) => {
  return HttpResponse.json({
    id: params.orderId,
    status: 'delivering',
    totalInCents: 3600,
    createdAt: new Date().toISOString(),
    customer: {
      name: 'John Doe',
      phone: '123-456-7890',
      email: 'john.doe@example.com',
    },
    orderItems: [
      {
        id: 'order-item-1',
        product: {
          name: 'Pepperoni',
        },
        quantity: 1,
        priceInCents: 1600,
      },
      {
        id: 'order-item-2',
        product: {
          name: 'Bacon',
        },
        quantity: 2,
        priceInCents: 2000,
      },
    ],
  })
})
