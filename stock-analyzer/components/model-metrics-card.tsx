"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ModelMetricsCardProps {
  metrics: {
    mse: number
    mae: number
    r2: number
  }
}

export default function ModelMetricsCard({ metrics }: ModelMetricsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Model Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          <div className="flex flex-col">
            <span className="text-2xl font-bold">{(metrics.r2 * 100).toFixed(2)}%</span>
            <span className="text-xs text-muted-foreground">R² Score</span>
            <div className="mt-2 h-2 w-full rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${Math.max(0, Math.min(100, metrics.r2 * 100))}%` }}
              />
            </div>
            <span className="mt-1 text-xs text-muted-foreground">Percentage of variance explained by the model</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold">{metrics.mse.toFixed(6)}</span>
              <span className="text-xs text-muted-foreground">Mean Squared Error</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">{metrics.mae.toFixed(6)}</span>
              <span className="text-xs text-muted-foreground">Mean Absolute Error</span>
            </div>
          </div>

          <div className="rounded-lg bg-muted p-3">
            <h4 className="mb-2 font-medium">Interpretation</h4>
            <p className="text-sm text-muted-foreground">
              {metrics.r2 > 0.7
                ? "The model shows strong predictive power, explaining a high percentage of the variance in stock returns."
                : metrics.r2 > 0.3
                  ? "The model shows moderate predictive power. Consider adding more features or tuning hyperparameters."
                  : "The model has limited predictive power. Stock returns are difficult to predict with the current features."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
