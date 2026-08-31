"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Loader2 } from "lucide-react"

interface StockSymbolFormProps {
  onSubmit: (symbol: string, days: number) => void
  isLoading: boolean
}

export default function StockSymbolForm({ onSubmit, isLoading }: StockSymbolFormProps) {
  const [symbol, setSymbol] = useState("^GSPC")
  const [days, setDays] = useState(365)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(symbol, days)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Stock</CardTitle>
        <CardDescription>Enter a stock symbol and select the time period for analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="symbol">Stock Symbol</Label>
              <Input
                id="symbol"
                placeholder="e.g. AAPL, MSFT, ^GSPC"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">Use ^ prefix for indices (e.g. ^GSPC for S&P 500)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="days">Time Period (Days): {days}</Label>
              <Slider
                id="days"
                min={30}
                max={1825}
                step={30}
                value={[days]}
                onValueChange={(value) => setDays(value[0])}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>30 days</span>
                <span>1 year</span>
                <span>5 years</span>
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading
              </>
            ) : (
              "Load Data & Run Prediction"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
