'use client'

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'

const mockData = [
  { day: 'السبت',   revenue: 1240 },
  { day: 'الأحد',   revenue: 2100 },
  { day: 'الاثنين', revenue: 1800 },
  { day: 'الثلاثاء',revenue: 2800 },
  { day: 'الأربعاء',revenue: 2400 },
  { day: 'الخميس', revenue: 3100 },
  { day: 'الجمعة', revenue: 3240 },
]

export function RevenueChart() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-white">الإيرادات</h3>
          <p className="text-sm text-neutral-500">آخر 7 أيام</p>
        </div>
        <span className="text-xs font-semibold text-accent-400 bg-accent-500/10 px-2.5 py-1 rounded-full border border-accent-500/20">
          ↑ 18% عن الأسبوع الماضي
        </span>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockData} barSize={24}>
            <XAxis
              dataKey="day"
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}`}
              width={45}
            />
            <Tooltip
              contentStyle={{
                background: '#111120',
                border: '1px solid #2e3450',
                borderRadius: 12,
                color: '#fff',
                fontSize: 13,
              }}
              formatter={(value: number) => [`${value} ر.س`, 'الإيرادات']}
              cursor={{ fill: 'rgba(99,102,241,0.05)' }}
            />
            <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
