"use client"

import { Card } from "@/app/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface EnrollmentChartProps {
  data: { name: string; value: number }[]
}

export const EnrollmentChart = ({ data }: EnrollmentChartProps) => {
  return (
    <Card className="col-span-4 lg:col-span-4 rounded-[22px] p-6 border-none shadow-sm bg-card flex flex-col justify-between">
      {/* --- HEADER --- */}
      <div className="flex items-start justify-between mb-8">
        <div className="space-y-1">
          <h3 className="text-base font-medium text-foreground">Số sinh viên đăng ký</h3>
          <p className="text-xs text-muted-foreground">Sinh viên đăng ký trong tuần qua</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Học viên
          </span>
        </div>
      </div>

      {/* --- CHART CONTENT --- */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -24, bottom: 0 }} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />

            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              ticks={[0, 40, 80, 120, 160]}
              domain={[0, 160]}
            />

            {/* Tooltip hover */}
            <Tooltip
              cursor={{ fill: "var(--muted)", opacity: 0.2 }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                backgroundColor: "var(--popover)",
                color: "var(--popover-foreground)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "12px",
                fontWeight: "500",
              }}
            />

            {/* Cột dữ liệu */}
            <Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
