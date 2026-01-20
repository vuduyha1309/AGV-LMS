"use client"

import { Card } from "@/app/components/ui/card"
import { ENROLLMENT_CHART_UI } from "@/lib/constants/chart.constants"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface EnrollmentChartProps {
  data: { name: string; value: number }[]
  title?: string
  subtitle?: string
  legend?: string
}

export const EnrollmentChart = ({
  data,
  title = ENROLLMENT_CHART_UI.DEFAULTS.TITLE,
  subtitle = ENROLLMENT_CHART_UI.DEFAULTS.SUBTITLE,
  legend = ENROLLMENT_CHART_UI.DEFAULTS.LEGEND,
}: EnrollmentChartProps) => {
  return (
    <Card className="col-span-4 lg:col-span-4 rounded-xl p-5 border-none shadow-sm bg-card flex flex-col justify-between h-fit">
      <div className="flex items-start justify-between mb-6">
        <div className="space-y-0.5">
          <h3 className="text-base font-bold text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2 px-2 py-1 bg-slate-50 rounded-md border">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {legend}
          </span>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -24, bottom: 0 }} barSize={28}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={ENROLLMENT_CHART_UI.STYLES.GRID_COLOR}
            />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fill: ENROLLMENT_CHART_UI.STYLES.TEXT_COLOR, fontSize: 11 }}
              dy={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: ENROLLMENT_CHART_UI.STYLES.TEXT_COLOR, fontSize: 11 }}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: ENROLLMENT_CHART_UI.STYLES.CURSOR_FILL, opacity: 0.1 }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                backgroundColor: ENROLLMENT_CHART_UI.STYLES.TOOLTIP_BG,
                color: ENROLLMENT_CHART_UI.STYLES.TOOLTIP_COLOR,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "11px",
              }}
              formatter={(value: number | undefined) => [value ?? 0, legend]}
            />
            <Bar
              dataKey="value"
              fill={ENROLLMENT_CHART_UI.STYLES.BAR_COLOR}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
