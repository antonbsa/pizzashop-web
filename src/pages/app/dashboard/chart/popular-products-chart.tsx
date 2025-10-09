import { useQuery } from '@tanstack/react-query'
import { BarChart, Loader2 } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import colors from 'tailwindcss/colors'

import { getPopularProducts } from '@/api/get-popular-products'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const COLORS = [
  colors.sky[500],
  colors.amber[500],
  colors.violet[500],
  colors.emerald[500],
  colors.rose[500],
]

export function PopularProductsChart() {
  const { data: popularProducts } = useQuery({
    queryKey: ['metrics', 'popular-products'],
    queryFn: getPopularProducts,
  })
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
        {popularProducts ? (
          <ResponsiveContainer width="100%" height={248}>
            <PieChart style={{ fontSize: 12 }}>
              <Pie
                data={popularProducts}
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
                      {popularProducts[index || 0].product.length > 12
                        ? popularProducts[index || 0].product
                            .substring(0, 12)
                            .concat('...')
                        : popularProducts[index || 0].product}{' '}
                      ({value})
                    </text>
                  )
                }}
              >
                {popularProducts.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index]}
                    className="stroke-card transition-opacity hover:opacity-80"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[240]px flex w-full items-center justify-center">
            <Loader2 className="text-muted-foreground size-8 animate-spin" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
