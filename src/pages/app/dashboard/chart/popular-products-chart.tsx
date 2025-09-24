import { BarChart } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import colors from 'tailwindcss/colors'

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const data = [
  { product: 'Pepperoni', amount: 40 },
  { product: 'Margherita', amount: 98 },
  { product: 'Quatro Queijos', amount: 43 },
  { product: 'Veggie', amount: 39 },
  { product: 'Havaiana', amount: 12 },
]

const COLORS = [
  colors.sky[500],
  colors.amber[500],
  colors.violet[500],
  colors.emerald[500],
  colors.rose[500],
]

export function PopularProductsChart() {
  return (
    <Card className="col-span-3">
      <CardHeader className="flex-row items-center justify-between pb-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">
            Produtos mais populares
          </CardTitle>
          <CardAction>
            <BarChart className="text-muted-foreground size-4" />
          </CardAction>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={248}>
          <PieChart style={{ fontSize: 12 }}>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="product"
              cx="50%"
              cy="50%"
              outerRadius={86}
              innerRadius={64}
              strokeWidth={8}
              labelLine={false}
              label={(props: {
                cx?: string | number
                cy?: string | number
                midAngle?: number
                innerRadius?: number
                outerRadius?: number
                value?: number
                index?: number
              }) => {
                const {
                  cx,
                  cy,
                  midAngle,
                  innerRadius,
                  outerRadius,
                  value,
                  index,
                } = props

                const RADIAN = Math.PI / 180
                const radius =
                  12 +
                  (innerRadius || 0) +
                  ((outerRadius || 0) - (innerRadius || 0))
                const x =
                  Number(cx || 0) +
                  radius * Math.cos(-((midAngle || 0) * RADIAN))
                const y =
                  Number(cy || 0) +
                  radius * Math.sin(-((midAngle || 0) * RADIAN))

                return (
                  <text
                    x={x}
                    y={y}
                    className="fill-muted-foreground text-xs"
                    textAnchor={x > Number(cx || 0) ? 'start' : 'end'}
                    dominantBaseline="central"
                  >
                    {data[index || 0].product.length > 12
                      ? data[index || 0].product.substring(0, 12).concat('...')
                      : data[index || 0].product}{' '}
                    ({value})
                  </text>
                )
              }}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index]}
                  className="stroke-card transition-opacity hover:opacity-80"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
