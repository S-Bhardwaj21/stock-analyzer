"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import StockDataChart from "@/components/stock-data-chart"
import SentimentAnalysisChart from "@/components/sentiment-analysis-chart"
import FeatureImportanceChart from "@/components/feature-importance-chart"
import PredictionResultsChart from "@/components/prediction-results-chart"
import ModelMetricsCard from "@/components/model-metrics-card"
import StockSymbolForm from "@/components/stock-symbol-form"
import { useToast } from "@/hooks/use-toast"
import { fetchStockData, runPredictionModel } from "@/lib/api"
import { Loader2 } from "lucide-react"

export default function StockPredictionDashboard() {
  const [stockData, setStockData] = useState<any>(null)
  const [predictionResults, setPredictionResults] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleStockSubmit = async (symbol: string, days: number) => {
    setIsLoading(true)
    try {
      const data = await fetchStockData(symbol, days)
      setStockData(data)

      const results = await runPredictionModel(symbol, days)
      setPredictionResults(results)

      toast({
        title: "Data loaded successfully",
        description: `Loaded ${data.length} days of data for ${symbol}`,
      })
    } catch (error) {
      toast({
        title: "Error loading data",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Stock Sentiment Predictor</h1>
          <p className="text-muted-foreground">
            Predict stock returns using technical indicators and sentiment analysis from Telegram data
          </p>
        </div>

        <StockSymbolForm onSubmit={handleStockSubmit} isLoading={isLoading} />

        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading data and running predictions...</span>
          </div>
        )}

        {stockData && predictionResults && !isLoading && (
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
              <TabsTrigger value="model">Model Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Stock Price History</CardTitle>
                    <CardDescription>Historical price data for {predictionResults.symbol}</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[400px]">
                    <StockDataChart data={stockData} />
                  </CardContent>
                </Card>

                <ModelMetricsCard metrics={predictionResults.metrics} />
              </div>
            </TabsContent>

            <TabsContent value="sentiment" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Analysis</CardTitle>
                  <CardDescription>NLTK and TextBlob sentiment scores from Telegram data</CardDescription>
                </CardHeader>
                <CardContent className="h-[500px]">
                  <SentimentAnalysisChart data={stockData} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="predictions" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Prediction Results</CardTitle>
                  <CardDescription>Actual vs. Predicted Returns</CardDescription>
                </CardHeader>
                <CardContent className="h-[500px]">
                  <PredictionResultsChart
                    actualReturns={predictionResults.actual_returns}
                    predictedReturns={predictionResults.predicted_returns}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="model" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Feature Importance</CardTitle>
                  <CardDescription>Relative importance of each feature in the prediction model</CardDescription>
                </CardHeader>
                <CardContent className="h-[500px]">
                  <FeatureImportanceChart featureImportance={predictionResults.feature_importance} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
