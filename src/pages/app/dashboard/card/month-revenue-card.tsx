import { DollarSign } from 'lucide-react'

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function MonthRevenueCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Receita total (mês)
        </CardTitle>
        <CardAction>
          <DollarSign className="text-muted-foreground size-4" />
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-1">
        <span className="text-2xl font-bold tracking-tight">R$ 1248,60</span>
        <p className="text-muted-foreground text-xs">
          <span className="text-emerald-500 dark:text-emerald-400">+2%</span> em
          relação ao mês anterior
        </p>
      </CardContent>
    </Card>
  )
}
