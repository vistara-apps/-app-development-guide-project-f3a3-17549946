
'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface BondingCurveChartProps {
  currentPrice: number
  totalKeys: number
}

export function BondingCurveChart({ currentPrice, totalKeys }: BondingCurveChartProps) {
  // Generate bonding curve data
  const generateCurveData = () => {
    const data = []
    const maxKeys = Math.min(totalKeys + 100, 500) // Show future projection
    
    for (let i = 1; i <= maxKeys; i += 5) {
      // Simple bonding curve: price = basePrice * (1 + supply/1000)
      const price = 0.01 * (1 + i / 1000)
      data.push({
        supply: i,
        price: price,
        isCurrent: i <= totalKeys
      })
    }
    return data
  }

  const data = generateCurveData()
  const currentSupply = totalKeys

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-text">Bonding Curve</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-muted">Historical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-muted rounded-full"></div>
            <span className="text-muted">Projected</span>
          </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="supply" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(220, 16%, 65%)' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(220, 16%, 65%)' }}
              tickFormatter={(value) => `${value.toFixed(3)}`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(220, 13%, 91%)',
                borderRadius: '6px',
                fontSize: '12px'
              }}
              formatter={(value: any, name: string) => [
                `${value.toFixed(4)} ETH`,
                'Price'
              ]}
              labelFormatter={(label) => `Supply: ${label} keys`}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(210, 92%, 47%)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: 'hsl(210, 92%, 47%)', strokeWidth: 2, fill: 'white' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
        <div className="text-center p-3 bg-surface border border-border rounded-md">
          <div className="font-semibold text-text">{currentSupply}</div>
          <div className="text-muted">Current Supply</div>
        </div>
        <div className="text-center p-3 bg-surface border border-border rounded-md">
          <div className="font-semibold text-text">{currentPrice.toFixed(4)} ETH</div>
          <div className="text-muted">Current Price</div>
        </div>
        <div className="text-center p-3 bg-surface border border-border rounded-md">
          <div className="font-semibold text-text">
            {(currentPrice * 1.1).toFixed(4)} ETH
          </div>
          <div className="text-muted">Next Key Price</div>
        </div>
      </div>
    </div>
  )
}
