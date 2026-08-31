// Mock API functions to simulate backend functionality
// In a real application, these would make actual API calls to your Python backend

export async function fetchStockData(symbol: string, days: number) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Generate mock stock data
  const today = new Date()
  const data = []

  let price = symbol === "^GSPC" ? 4500 : 150
  let volume = symbol === "^GSPC" ? 4000000000 : 10000000

  for (let i = days; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Random price movement
    const change = (Math.random() - 0.48) * (price * 0.02)
    price += change

    // Random volume
    volume = volume * (0.9 + Math.random() * 0.2)

    const returns = i < days ? (price - data[data.length - 1].Close) / data[data.length - 1].Close : 0

    data.push({
      Date: date.toISOString().split("T")[0],
      Open: price - Math.random() * 2,
      High: price + Math.random() * 2,
      Low: price - Math.random() * 2,
      Close: price,
      Volume: Math.round(volume),
      Returns: returns,
      nltk_sentiment: Math.random() * 0.6 - 0.3 + returns * 5, // Correlate somewhat with returns
      textblob_sentiment: Math.random() * 0.6 - 0.3 + returns * 3, // Correlate somewhat with returns
    })
  }

  // Calculate moving averages
  for (let i = 0; i < data.length; i++) {
    if (i >= 5) {
      data[i].MA5 = data.slice(i - 5, i).reduce((sum, d) => sum + d.Close, 0) / 5
    }
    if (i >= 10) {
      data[i].MA10 = data.slice(i - 10, i).reduce((sum, d) => sum + d.Close, 0) / 10
    }
    if (i >= 20) {
      data[i].MA20 = data.slice(i - 20, i).reduce((sum, d) => sum + d.Close, 0) / 20
    }

    // Add volatility
    if (i >= 20) {
      const returns = data.slice(i - 20, i).map((d) => d.Returns)
      const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length
      data[i].Volatility = Math.sqrt(returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length)
    }
  }

  return data
}

export async function runPredictionModel(symbol: string, days: number) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Generate mock prediction results
  const testSize = 50
  const actualReturns = Array(testSize)
    .fill(0)
    .map(() => (Math.random() - 0.5) * 0.02)

  // Generate predicted returns with some correlation to actual returns
  const predictedReturns = actualReturns.map((actual) => {
    return actual * 0.7 + (Math.random() - 0.5) * 0.01
  })

  // Generate mock feature importance
  const featureImportance = [
    { feature: "Close", importance: 0.18 },
    { feature: "MA5", importance: 0.15 },
    { feature: "Volatility", importance: 0.14 },
    { feature: "MA10", importance: 0.12 },
    { feature: "nltk_sentiment", importance: 0.1 },
    { feature: "textblob_sentiment", importance: 0.09 },
    { feature: "Returns", importance: 0.08 },
    { feature: "Volume", importance: 0.06 },
    { feature: "Open", importance: 0.04 },
    { feature: "High", importance: 0.02 },
    { feature: "Low", importance: 0.02 },
  ]

  // Calculate mock metrics
  const mse = 0.000025
  const mae = 0.004
  const r2 = 0.42

  return {
    symbol,
    actual_returns: actualReturns,
    predicted_returns: predictedReturns,
    feature_importance: featureImportance,
    metrics: {
      mse,
      mae,
      r2,
    },
  }
}
