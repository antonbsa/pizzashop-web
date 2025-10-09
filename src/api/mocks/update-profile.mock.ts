import { http, HttpResponse } from 'msw'

import type { UpdateProfileData } from '../update-profile'

export const updateProfileMock = http.put<never, UpdateProfileData>(
  '/profile',
  async ({ request }) => {
    const { name } = await request.json()

    if (name === 'Error') {
      return new HttpResponse(null, { status: 400 })
    }

    return new HttpResponse(null, { status: 204 })
  },
)
