// AI/ML features utilities

// Text analysis
export function analyzeText(text) {
  const words = text.toLowerCase().split(/\s+/)
  const wordCount = words.length
  const charCount = text.length
  const sentenceCount = text.split(/[.!?]+/).filter(Boolean).length
  const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / wordCount

  // Simple sentiment analysis
  const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'happy', 'joy']
  const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'sad', 'angry', 'disappointed']

  const positiveCount = words.filter((word) => positiveWords.includes(word)).length
  const negativeCount = words.filter((word) => negativeWords.includes(word)).length

  let sentiment = 'neutral'
  if (positiveCount > negativeCount) sentiment = 'positive'
  else if (negativeCount > positiveCount) sentiment = 'negative'

  return {
    wordCount,
    charCount,
    sentenceCount,
    avgWordLength: avgWordLength.toFixed(2),
    sentiment,
    positiveWords: positiveCount,
    negativeWords: negativeCount,
  }
}

// Keyword extraction
export function extractKeywords(text, maxKeywords = 10) {
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((word) => word.length > 3)

  const wordFreq = {}
  words.forEach((word) => {
    wordFreq[word] = (wordFreq[word] || 0) + 1
  })

  return Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxKeywords)
    .map(([word, count]) => ({ word, count }))
}

// Text summarization (simple extractive)
export function summarizeText(text, maxSentences = 3) {
  const sentences = text.split(/[.!?]+/).filter(Boolean)

  if (sentences.length <= maxSentences) {
    return text
  }

  // Score sentences by word frequency
  const words = text.toLowerCase().split(/\s+/)
  const wordFreq = {}
  words.forEach((word) => {
    wordFreq[word] = (wordFreq[word] || 0) + 1
  })

  const scoredSentences = sentences.map((sentence) => {
    const sentenceWords = sentence.toLowerCase().split(/\s+/)
    const score = sentenceWords.reduce((sum, word) => sum + (wordFreq[word] || 0), 0)
    return { sentence: sentence.trim(), score }
  })

  return scoredSentences
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSentences)
    .map((item) => item.sentence)
    .join('. ') + '.'
}

// Auto-complete suggestions
export function getAutoCompleteSuggestions(input, dictionary, maxSuggestions = 5) {
  const lowerInput = input.toLowerCase()

  return dictionary
    .filter((item) => item.toLowerCase().includes(lowerInput))
    .slice(0, maxSuggestions)
}

// Smart search with fuzzy matching
export function fuzzySearch(query, items, keys = []) {
  const lowerQuery = query.toLowerCase()

  return items
    .map((item) => {
      let score = 0

      if (keys.length === 0) {
        // Search in all string properties
        Object.values(item).forEach((value) => {
          if (typeof value === 'string') {
            const lowerValue = value.toLowerCase()
            if (lowerValue.includes(lowerQuery)) {
              score += 1
            }
            if (lowerValue.startsWith(lowerQuery)) {
              score += 2
            }
          }
        })
      } else {
        // Search in specified keys
        keys.forEach((key) => {
          const value = item[key]
          if (typeof value === 'string') {
            const lowerValue = value.toLowerCase()
            if (lowerValue.includes(lowerQuery)) {
              score += 1
            }
            if (lowerValue.startsWith(lowerQuery)) {
              score += 2
            }
          }
        })
      }

      return { item, score }
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item)
}

// Pattern detection
export function detectPatterns(data) {
  if (!Array.isArray(data) || data.length === 0) {
    return { patterns: [], insights: [] }
  }

  const patterns = []
  const insights = []

  // Detect trends
  if (data.length >= 2) {
    const first = data[0]
    const last = data[data.length - 1]

    if (typeof first === 'number' && typeof last === 'number') {
      const change = ((last - first) / first) * 100
      if (change > 10) {
        patterns.push({ type: 'increasing', change: change.toFixed(2) })
        insights.push('Data shows an increasing trend')
      } else if (change < -10) {
        patterns.push({ type: 'decreasing', change: change.toFixed(2) })
        insights.push('Data shows a decreasing trend')
      }
    }
  }

  // Detect outliers
  if (data.length >= 3) {
    const numbers = data.filter((item) => typeof item === 'number')
    if (numbers.length >= 3) {
      const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length
      const stdDev = Math.sqrt(
        numbers.reduce((sum, num) => sum + Math.pow(num - mean, 2), 0) / numbers.length
      )

      const outliers = numbers.filter((num) => Math.abs(num - mean) > 2 * stdDev)
      if (outliers.length > 0) {
        patterns.push({ type: 'outliers', count: outliers.length })
        insights.push(`Detected ${outliers.length} outlier(s) in the data`)
      }
    }
  }

  return { patterns, insights }
}

// Recommendation engine (simple collaborative filtering)
export function getRecommendations(userPreferences, items, maxRecommendations = 5) {
  return items
    .map((item) => {
      let score = 0

      // Calculate similarity based on preferences
      Object.entries(userPreferences).forEach(([key, value]) => {
        if (item[key] === value) {
          score += 1
        }
      })

      return { item, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, maxRecommendations)
    .map((result) => result.item)
}

// Anomaly detection
export function detectAnomalies(data, threshold = 2) {
  if (!Array.isArray(data) || data.length < 3) {
    return []
  }

  const numbers = data.filter((item) => typeof item === 'number')
  const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length
  const stdDev = Math.sqrt(
    numbers.reduce((sum, num) => sum + Math.pow(num - mean, 2), 0) / numbers.length
  )

  return data
    .map((value, index) => ({
      index,
      value,
      isAnomaly: typeof value === 'number' && Math.abs(value - mean) > threshold * stdDev,
      deviation: typeof value === 'number' ? (value - mean) / stdDev : 0,
    }))
    .filter((item) => item.isAnomaly)
}

// Time series forecasting (simple moving average)
export function forecastTimeSeries(data, periods = 5) {
  if (!Array.isArray(data) || data.length < 3) {
    return []
  }

  const windowSize = Math.min(3, data.length)
  const forecast = []

  for (let i = 0; i < periods; i++) {
    const window = data.slice(-windowSize)
    const avg = window.reduce((a, b) => a + b, 0) / window.length
    forecast.push(avg)
    data.push(avg)
  }

  return forecast
}

// Natural language processing helpers
export function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
}

export function countTokens(text) {
  return tokenize(text).length
}

export function extractNumbers(text) {
  const matches = text.match(/-?\d+\.?\d*/g)
  return matches ? matches.map(Number) : []
}

export function extractDates(text) {
  const datePatterns = [
    /\d{4}-\d{2}-\d{2}/g,
    /\d{2}\/\d{2}\/\d{4}/g,
    /\d{2}-\d{2}-\d{4}/g,
  ]

  const dates = []
  datePatterns.forEach((pattern) => {
    const matches = text.match(pattern)
    if (matches) {
      dates.push(...matches)
    }
  })

  return dates
}

// Clustering (simple k-means)
export function kMeansClustering(data, k = 3, maxIterations = 100) {
  if (!Array.isArray(data) || data.length < k) {
    return { clusters: [], centroids: [] }
  }

  // Initialize centroids randomly
  let centroids = data.slice(0, k)
  let clusters = []

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    // Assign points to nearest centroid
    clusters = Array.from({ length: k }, () => [])

    data.forEach((point) => {
      let minDistance = Infinity
      let nearestCentroid = 0

      centroids.forEach((centroid, index) => {
        const distance = Math.sqrt(
          Math.pow(point - centroid, 2)
        )
        if (distance < minDistance) {
          minDistance = distance
          nearestCentroid = index
        }
      })

      clusters[nearestCentroid].push(point)
    })

    // Update centroids
    const newCentroids = clusters.map((cluster) => {
      if (cluster.length === 0) return centroids[0]
      return cluster.reduce((sum, point) => sum + point, 0) / cluster.length
    })

    // Check for convergence
    if (newCentroids.every((centroid, index) => centroid === centroids[index])) {
      break
    }

    centroids = newCentroids
  }

  return { clusters, centroids }
}
