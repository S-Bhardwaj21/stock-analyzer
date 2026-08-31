"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  ZAxis,
  Brush,
  ReferenceLine,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

interface SentimentAnalysisChartProps {
  data: any[]
}

export default function SentimentAnalysisChart({ data }: SentimentAnalysisChartProps) {
  const [chartType, setChartType] = useState<"timeline" | "correlation">("timeline")

  // Format data for the charts
  const formattedData = data
    .map((item) => ({
      date: new Date(item.Date).toLocaleDateString(),
      nltk: item.nltk_sentiment,
      textblob: item.textblob_sentiment,
      returns: item.Returns * 100, // Convert to percentage
      price: item.Close,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Take only the last 100 data points for better visualization
  const displayData = formattedData.slice(-100)

  // Calculate correlation data
  const correlationData = formattedData.map((item) => ({
    nltk: item.nltk,
    textblob: item.textblob,
    returns: item.returns,
    date: item.date,
  }))

  return (
    <div className="h-full w-full">
      <Tabs value={chartType} onValueChange={(value) => setChartType(value as any)} className="h-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="timeline">Sentiment Timeline</TabsTrigger>
          <TabsTrigger value="correlation">Sentiment vs Returns</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={displayData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(value) => value.slice(0, 5)} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" domain={[-1, 1]} />
              <Tooltip />
              <Legend />
              <ReferenceLine yAxisId="right" y={0} stroke="#666" />
              <Line yAxisId="left" type="monotone" dataKey="returns" stroke="#8884d8" name="Returns (%)" dot={false} />
              <Line yAxisId="right" type="monotone" dataKey="nltk" stroke="#82ca9d" name="NLTK Sentiment" dot={false} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="textblob"
                stroke="#ffc658"
                name="TextBlob Sentiment"
                dot={false}
              />
              <Brush dataKey="date" height={30} stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </TabsContent>

        <TabsContent value="correlation" className="h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="nltk" name="NLTK Sentiment" domain={[-1, 1]} />
              <YAxis type="number" dataKey="returns" name="Returns (%)" />
              <ZAxis type="category" dataKey="date" name="Date" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(value, name) => {
                  return name === "Returns (%)" ? `${value.toFixed(2)}%` : value.toFixed(2)
                }}
              />
              <Legend />
              <Scatter name="NLTK Sentiment vs Returns" data={correlationData} fill="#8884d8" />
            </ScatterChart>
          </ResponsiveContainer>
        </TabsContent>
      </Tabs>
    </div>
  )
}
