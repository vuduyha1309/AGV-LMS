"use client"

import { Card } from "@/app/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface EnrollmentChartProps {
  data: { name: string; value: number }[]
  title?: string
  subtitle?: string
  legend?: string
}

export const EnrollmentChart = ({
  data,
  title = "Số sinh viên đăng ký",
  subtitle = "Sinh viên đăng ký trong tuần qua",
  legend = "Học viên",
}: EnrollmentChartProps) => {
  return (
    // p-5 thay vì p-6
    <Card className="col-span-4 lg:col-span-4 rounded-xl p-5 border-none shadow-sm bg-card flex flex-col justify-between">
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

      {/* Giảm chiều cao xuống 250px cho gọn */}
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -24, bottom: 0 }} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              // Font size 11px
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              dy={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              // Font size 11px
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)", opacity: 0.1 }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                backgroundColor: "var(--popover)",
                color: "var(--popover-foreground)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "11px",
              }}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [value, legend]}
            />
            <Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
