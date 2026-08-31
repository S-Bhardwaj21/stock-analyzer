"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts"

interface FeatureImportanceChartProps {
  featureImportance: { feature: string; importance: number }[]
}

export default function FeatureImportanceChart({ featureImportance }: FeatureImportanceChartProps) {
  // Sort by importance
  const sortedData = [...featureImportance].sort((a, b) => b.importance - a.importance)

  // Generate colors based on importance
  const colors = sortedData.map((item, index) => {
    const value = item.importance
    // Color gradient from most important (dark blue) to least important (light blue)
    return `rgb(${Math.round(100 + 155 * (1 - value * 5))}, ${Math.round(120 + 135 * (1 - value * 5))}, ${Math.round(200 + 55 * (1 - value * 5))})`
  })

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={sortedData} layout="vertical" margin={{ top: 20, right: 30, left: 100, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, Math.max(...sortedData.map((d) => d.importance)) * 1.1]} />
        <YAxis type="category" dataKey="feature" tick={{ fontSize: 12 }} width={100} />
        <Tooltip formatter={(value) => [`${(value * 100).toFixed(2)}%`, "Importance"]} />
        <Legend />
        <Bar dataKey="importance" name="Feature Importance">
          {sortedData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
