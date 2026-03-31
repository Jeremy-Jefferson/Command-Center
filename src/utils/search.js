// Advanced search utilities

// Search index for fast full-text search
class SearchIndex {
  constructor() {
    this.index = new Map()
    this.documents = new Map()
  }

  // Add document to index
  addDocument(id, text, metadata = {}) {
    this.documents.set(id, { text, metadata })
    const words = this.tokenize(text)
    words.forEach((word) => {
      if (!this.index.has(word)) {
        this.index.set(word, new Set())
      }
      this.index.get(word).add(id)
    })
  }

  // Remove document from index
  removeDocument(id) {
    const doc = this.documents.get(id)
    if (doc) {
      const words = this.tokenize(doc.text)
      words.forEach((word) => {
        const docs = this.index.get(word)
        if (docs) {
          docs.delete(id)
          if (docs.size === 0) {
            this.index.delete(word)
          }
        }
      })
      this.documents.delete(id)
    }
  }

  // Tokenize text
  tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter((word) => word.length > 2)
  }

  // Search documents
  search(query, options = {}) {
    const { limit = 50, threshold = 0.1 } = options
    const queryWords = this.tokenize(query)
    const scores = new Map()

    queryWords.forEach((word) => {
      // Exact match
      const exactMatches = this.index.get(word)
      if (exactMatches) {
        exactMatches.forEach((id) => {
          scores.set(id, (scores.get(id) || 0) + 2)
        })
      }

      // Fuzzy match
      this.index.forEach((docs, indexWord) => {
        if (this.isFuzzyMatch(word, indexWord)) {
          docs.forEach((id) => {
            scores.set(id, (scores.get(id) || 0) + 1)
          })
        }
      })
    })

    // Sort by score and return results
    const results = Array.from(scores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id, score]) => ({
        id,
        score,
        document: this.documents.get(id),
      }))
      .filter((result) => result.score >= threshold)

    return results
  }

  // Fuzzy match using Levenshtein distance
  isFuzzyMatch(word1, word2, maxDistance = 2) {
    if (Math.abs(word1.length - word2.length) > maxDistance) {
      return false
    }

    const distance = this.levenshteinDistance(word1, word2)
    return distance <= maxDistance
  }

  // Levenshtein distance
  levenshteinDistance(str1, str2) {
    const m = str1.length
    const n = str2.length
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))

    for (let i = 0; i <= m; i++) dp[i][0] = i
    for (let j = 0; j <= n; j++) dp[0][j] = j

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (str1[i - 1] === str2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1]
        } else {
          dp[i][j] = Math.min(
            dp[i - 1][j - 1] + 1,
            dp[i - 1][j] + 1,
            dp[i][j - 1] + 1
          )
        }
      }
    }

    return dp[m][n]
  }

  // Clear index
  clear() {
    this.index.clear()
    this.documents.clear()
  }

  // Get index size
  get size() {
    return this.documents.size
  }
}

export const searchIndex = new SearchIndex()

// Search history manager
class SearchHistory {
  constructor(maxSize = 50) {
    this.maxSize = maxSize
    this.history = this.load()
  }

  // Load from localStorage
  load() {
    try {
      const saved = localStorage.getItem('searchHistory')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  }

  // Save to localStorage
  save() {
    try {
      localStorage.setItem('searchHistory', JSON.stringify(this.history))
    } catch {
      // Ignore localStorage errors
    }
  }

  // Add search query
  add(query) {
    if (!query || query.trim().length === 0) return

    // Remove if already exists
    this.history = this.history.filter((item) => item.query !== query)

    // Add to beginning
    this.history.unshift({
      query,
      timestamp: Date.now(),
    })

    // Limit size
    if (this.history.length > this.maxSize) {
      this.history = this.history.slice(0, this.maxSize)
    }

    this.save()
  }

  // Get history
  get(limit = 10) {
    return this.history.slice(0, limit)
  }

  // Clear history
  clear() {
    this.history = []
    this.save()
  }

  // Remove item
  remove(query) {
    this.history = this.history.filter((item) => item.query !== query)
    this.save()
  }
}

export const searchHistory = new SearchHistory()

// Search suggestions
export function getSearchSuggestions(query, data, options = {}) {
  const { limit = 5, field = 'name' } = options

  if (!query || query.length < 2) return []

  const lowerQuery = query.toLowerCase()
  return data
    .filter((item) => {
      const value = item[field]
      return value && value.toLowerCase().includes(lowerQuery)
    })
    .slice(0, limit)
    .map((item) => item[field])
}

// Highlight search terms
export function highlightSearchTerms(text, query) {
  if (!query) return text

  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
  let result = text

  words.forEach((word) => {
    const regex = new RegExp(`(${word})`, 'gi')
    result = result.replace(regex, '<mark class="bg-accent-primary/20 text-accent-primary">$1</mark>')
  })

  return result
}

// Search filters
export function applySearchFilters(data, filters) {
  return data.filter((item) => {
    for (const [key, value] of Object.entries(filters)) {
      if (value === null || value === undefined || value === '') continue

      if (Array.isArray(value)) {
        if (value.length > 0 && !value.includes(item[key])) {
          return false
        }
      } else if (item[key] !== value) {
        return false
      }
    }
    return true
  })
}

// Sort search results
export function sortSearchResults(results, sortBy, sortOrder = 'asc') {
  return [...results].sort((a, b) => {
    let comparison = 0

    if (sortBy === 'relevance') {
      comparison = (b.score || 0) - (a.score || 0)
    } else if (sortBy === 'date') {
      comparison = new Date(b.createdAt || b.updatedAt) - new Date(a.createdAt || a.updatedAt)
    } else if (sortBy === 'name') {
      comparison = (a.name || '').localeCompare(b.name || '')
    }

    return sortOrder === 'asc' ? comparison : -comparison
  })
}

// Debounce search
export function debounceSearch(callback, delay = 300) {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => callback(...args), delay)
  }
}
