export type OrderStatus =
  | 'pending'
  | 'canceled'
  | 'processing'
  | 'delivering'
  | 'delivered'

interface OrderStatusProps {
  status: OrderStatus
}

const orderStatusMap: Record<OrderStatus, { label: string; color: string }> = {
  pending: {
    label: 'Pendente',
    color: 'bg-slate-500',
  },
  canceled: {
    label: 'Cancelado',
    color: 'bg-rose-500',
  },
  processing: {
    label: 'Em processamento',
    color: 'bg-amber-500',
  },
  delivering: {
    label: 'Em entrega',
    color: 'bg-amber-500',
  },
  delivered: {
    label: 'Entregue',
    color: 'bg-emerald-500',
  },
}

export function OrderStatus({ status }: OrderStatusProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`size-2 rounded-full ${orderStatusMap[status].color}`}
      ></span>
      <span className="text-muted-foreground font-medium">
        {orderStatusMap[status].label}
      </span>
    </div>
  )
}
