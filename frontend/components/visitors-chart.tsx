"use client"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { day: "Mon", followers: 12 },
  { day: "Tue", followers: 15 },
  { day: "Wed", followers: 18 },
  { day: "Thu", followers: 22 },
  { day: "Fri", followers: 28 },
  { day: "Sat", followers: 35 },
  { day: "Sun", followers: 31 },
  { day: "Mon", followers: 25 },
  { day: "Tue", followers: 20 },
  { day: "Wed", followers: 23 },
  { day: "Thu", followers: 19 },
  { day: "Fri", followers: 32 },
  { day: "Sat", followers: 38 },
  { day: "Sun", followers: 36 },
  { day: "Mon", followers: 27 },
  { day: "Tue", followers: 17 },
  { day: "Wed", followers: 21 },
  { day: "Thu", followers: 24 },
  { day: "Fri", followers: 30 },
  { day: "Sat", followers: 37 },
  { day: "Sun", followers: 34 },
  { day: "Mon", followers: 26 },
  { day: "Tue", followers: 19 },
  { day: "Wed", followers: 22 },
  { day: "Thu", followers: 21 },
  { day: "Fri", followers: 29 },
  { day: "Sat", followers: 39 },
  { day: "Sun", followers: 33 },
  { day: "Mon", followers: 28 },
  { day: "Tue", followers: 18 },
]

export function VisitorsChart() {
  const totalFollowers = data.reduce((sum, item) => sum + item.followers, 0)
  const avgFollowersPerDay = Math.round(totalFollowers / data.length)
  const maxFollowers = Math.max(...data.map((item) => item.followers))
  const minFollowers = Math.min(...data.map((item) => item.followers))

  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950 dark:to-pink-950 rounded-lg p-4 border border-rose-200 dark:border-rose-800">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-300 mb-1">Total Followers</p>
          <p className="text-2xl font-bold text-rose-900 dark:text-rose-100">{totalFollowers}</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-300 mb-1">Avg/Day</p>
          <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">{avgFollowersPerDay}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
          <p className="text-xs font-medium text-purple-700 dark:text-purple-300 mb-1">Peak Followers</p>
          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">{maxFollowers}</p>
        </div>
      </div>

      <ChartContainer
        config={{
          followers: { label: "Instagram Followers", color: "hsl(var(--chart-2))" },
        }}
        className="w-full h-[250px]"
      >
        <ResponsiveContainer width="100%" height="100%">
  <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />

    <XAxis
      dataKey="day"
      tick={{ fill: "#ffffff" }}
      tickLine={{ stroke: "#ffffff" }}
      axisLine={{ stroke: "#ffffff" }}
    />

    <YAxis
      tick={{ fill: "#ffffff" }}
      tickLine={{ stroke: "#ffffff" }}
      axisLine={{ stroke: "#ffffff" }}
    />

    <ChartTooltip content={<ChartTooltipContent />} />

    <Line
      type="monotone"
      dataKey="followers"
      stroke="#ffffff"
      strokeWidth={3}
      dot={{ fill: "#ffffff", r: 4 }}
      activeDot={{ fill: "#ffffff", r: 6 }}
    />
  </LineChart>
</ResponsiveContainer>

      </ChartContainer>
    </div>
  )
}
