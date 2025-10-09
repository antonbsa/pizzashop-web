import { render } from '@testing-library/react'

import { OrderStatus } from './order-status'

describe('Order Status', () => {
  it('should display the correct text when order status is pending', () => {
    const wrapper = render(<OrderStatus status="pending" />)

    wrapper.debug()

    const statusText = wrapper.getByText('Pendente')
    expect(statusText).toBeInTheDocument()

    const badgeElement = wrapper.getByTestId('status-badge')
    expect(badgeElement).toHaveClass('bg-slate-400')
  })

  it('should display the correct text when order status is canceled', () => {
    const wrapper = render(<OrderStatus status="canceled" />)

    wrapper.debug()

    const statusText = wrapper.getByText('Cancelado')
    expect(statusText).toBeInTheDocument()

    const badgeElement = wrapper.getByTestId('status-badge')
    expect(badgeElement).toHaveClass('bg-rose-500')
  })

  it('should display the correct text when order status is delivering', () => {
    const wrapper = render(<OrderStatus status="delivering" />)

    wrapper.debug()

    const statusText = wrapper.getByText('Em entrega')
    expect(statusText).toBeInTheDocument()

    const badgeElement = wrapper.getByTestId('status-badge')
    expect(badgeElement).toHaveClass('bg-amber-500')
  })

  it('should display the correct text when order status is processing', () => {
    const wrapper = render(<OrderStatus status="processing" />)

    wrapper.debug()

    const statusText = wrapper.getByText('Em preparo')
    expect(statusText).toBeInTheDocument()

    const badgeElement = wrapper.getByTestId('status-badge')
    expect(badgeElement).toHaveClass('bg-amber-500')
  })

  it('should display the correct text when order status is delivered', () => {
    const wrapper = render(<OrderStatus status="delivered" />)

    wrapper.debug()

    const statusText = wrapper.getByText('Entregue')
    expect(statusText).toBeInTheDocument()

    const badgeElement = wrapper.getByTestId('status-badge')
    expect(badgeElement).toHaveClass('bg-emerald-500')
  })
})
