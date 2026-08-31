"use client"

import { useState } from "react"
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  Brush,
  ReferenceLine,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface PredictionResultsChartProps {
  actualReturns: number[]
  predictedReturns: number[]
}

export default function PredictionResultsChart({ actualReturns, predictedReturns }: PredictionResultsChartProps) {
  const [chartType, setChartType] = useState<"scatter" | "timeline">("scatter")

  // Create data for scatter plot
  const scatterData = actualReturns.map((actual, index) => ({
    actual: actual * 100, // Convert to percentage
    predicted: predictedReturns[index] * 100, // Convert to percentage
    index: index,
  }))

  // Create data for timeline
  const timelineData = actualReturns.map((actual, index) => ({
    index: index,
    actual: actual * 100, // Convert to percentage
    predicted: predictedReturns[index] * 100, // Convert to percentage
  }))

  // Calculate perfect prediction line
  const minValue = Math.min(...scatterData.map((d) => Math.min(d.actual, d.predicted)))
  const maxValue = Math.max(...scatterData.map((d) => Math.max(d.actual, d.predicted)))
  const perfectLine = [
    { x: minValue, y: minValue },
    { x: maxValue, y: maxValue },
  ]

  return (
    <div className="h-full w-full">
      <Tabs value={chartType} onValueChange={(value) => setChartType(value as any)} className="h-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="scatter">Scatter Plot</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="scatter" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis
                type="number"
                dataKey="actual"
                name="Actual Returns (%)"
                domain={[minValue, maxValue]}
                label={{ value: "Actual Returns (%)", position: "insideBottom", offset: -5 }}
              />
              <YAxis
                type="number"
                dataKey="predicted"
                name="Predicted Returns (%)"
                domain={[minValue, maxValue]}
                label={{ value: "Predicted Returns (%)", angle: -90, position: "insideLeft" }}
              />
              <ZAxis type="number" dataKey="index" range={[20, 20]} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(value) => `${value.toFixed(2)}%`} />
              <Legend />
              <Scatter name="Actual vs Predicted" data={scatterData} fill="#8884d8" />
              <Scatter
                name="Perfect Prediction"
                data={perfectLine}
                line={{ stroke: "red", strokeWidth: 2 }}
                shape="line"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </TabsContent>

        <TabsContent value="timeline" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timelineData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="index" label={{ value: "Test Sample Index", position: "insideBottom", offset: -5 }} />
              <YAxis label={{ value: "Returns (%)", angle: -90, position: "insideLeft" }} />
              <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
              <Legend />
              <ReferenceLine y={0} stroke="#666" />
              <Line type="monotone" dataKey="actual" stroke="#8884d8" name="Actual Returns" dot={false} />
              <Line type="monotone" dataKey="predicted" stroke="#82ca9d" name="Predicted Returns" dot={false} />
              <Brush dataKey="index" height={30} stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </TabsContent>
      </Tabs>
    </div>
  )
}
