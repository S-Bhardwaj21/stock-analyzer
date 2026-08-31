"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface StockDataChartProps {
  data: any[]
}

export default function StockDataChart({ data }: StockDataChartProps) {
  const [chartType, setChartType] = useState<"price" | "volume" | "returns">("price")

  // Format dates and ensure data is sorted chronologically
  const formattedData = data
    .map((item) => ({
      date: new Date(item.Date).toLocaleDateString(),
      Price: item.Close,
      Volume: item.Volume / 1000000, // Convert to millions
      Returns: item.Returns * 100, // Convert to percentage
      MA5: item.MA5,
      MA10: item.MA10,
      MA20: item.MA20,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Take only the last 100 data points for better visualization
  const displayData = formattedData.slice(-100)

  return (
    <div className="h-full w-full">
      <Tabs value={chartType} onValueChange={(value) => setChartType(value as any)} className="h-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="price">Price</TabsTrigger>
          <TabsTrigger value="volume">Volume</TabsTrigger>
          <TabsTrigger value="returns">Returns</TabsTrigger>
        </TabsList>

        <TabsContent value="price" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={displayData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMA5" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMA10" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffc658" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ffc658" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(value) => value.slice(0, 5)} />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="Price" stroke="#8884d8" fillOpacity={1} fill="url(#colorPrice)" />
              <Area type="monotone" dataKey="MA5" stroke="#82ca9d" fillOpacity={0} />
              <Area type="monotone" dataKey="MA10" stroke="#ffc658" fillOpacity={0} />
              <Area type="monotone" dataKey="MA20" stroke="#ff7300" fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </TabsContent>

        <TabsContent value="volume" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(value) => value.slice(0, 5)} />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip formatter={(value) => [`${value.toFixed(2)}M`, "Volume"]} />
              <Legend />
              <Bar dataKey="Volume" fill="#8884d8" name="Volume (millions)" />
            </BarChart>
          </ResponsiveContainer>
        </TabsContent>

        <TabsContent value="returns" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(value) => value.slice(0, 5)} />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip formatter={(value) => [`${value.toFixed(2)}%`, "Returns"]} />
              <Legend />
              <Bar dataKey="Returns" fill="#82ca9d" name="Daily Returns (%)" />
            </BarChart>
          </ResponsiveContainer>
        </TabsContent>
      </Tabs>
    </div>
  )
}
