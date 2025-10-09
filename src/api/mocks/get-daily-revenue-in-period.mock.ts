import { http, HttpResponse } from 'msw'

import type { GetDailyRevenueInPeriodResponse } from '../get-daily-revenue-in-period'

export const getDailyRevenueInPeriodMock = http.get<
  never,
  never,
  GetDailyRevenueInPeriodResponse
>('/metrics/daily-receipt-in-period', () => {
  return HttpResponse.json([
    { date: '01/10/2025', receipt: 100 },
    { date: '02/10/2025', receipt: 200 },
    { date: '03/10/2025', receipt: 150 },
    { date: '04/10/2025', receipt: 300 },
    { date: '05/10/2025', receipt: 250 },
    { date: '06/10/2025', receipt: 400 },
    { date: '07/10/2025', receipt: 350 },
  ])
})
