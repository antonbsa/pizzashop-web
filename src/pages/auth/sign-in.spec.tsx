import { QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router'

import { queryClient } from '@/lib/react-query'

import { SignIn } from './sign-in'

describe('Signin', () => {
  it('should set default email input value if email is present on search params', () => {
    const wrapper = render(<SignIn />, {
      wrapper: ({ children }) => {
        return (
          <HelmetProvider>
            <MemoryRouter
              initialEntries={['/sign-in?email=johndoe@example.com']}
            >
              <QueryClientProvider client={queryClient}>
                {children}
              </QueryClientProvider>
            </MemoryRouter>
          </HelmetProvider>
        )
      },
    })

    const emailInput: HTMLInputElement = wrapper.getByLabelText(
      'Seu E-mail',
    ) as HTMLInputElement
    expect(emailInput.value).toEqual('johndoe@example.com')
  })
})
