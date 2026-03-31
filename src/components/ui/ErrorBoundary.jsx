import { Component } from 'react'
import Button from './Button'
import Icon from './Icon'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // Log error to error reporting service
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (this.state.hasError) {
      const { fallback: Fallback } = this.props

      if (Fallback) {
        return (
          <Fallback
            error={this.state.error}
            errorInfo={this.state.errorInfo}
            onReset={this.handleReset}
          />
        )
      }

      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary p-8">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-status-error/10">
            <Icon name="warning" size="xl" className="text-status-error" />
          </div>
          <h2 className="mb-2 text-xl font-bold text-text-primary">Something went wrong</h2>
          <p className="mb-6 max-w-md text-center text-sm text-text-secondary">
            An unexpected error occurred. Please try refreshing the page or contact support if the problem persists.
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => window.location.reload()}>
              <Icon name="refresh" size="sm" className="mr-2" />
              Refresh Page
            </Button>
            <Button variant="primary" onClick={this.handleReset}>
              <Icon name="arrowLeft" size="sm" className="mr-2" />
              Try Again
            </Button>
          </div>
          {import.meta.env.DEV && this.state.errorInfo && (
            <details className="mt-6 w-full max-w-2xl">
              <summary className="cursor-pointer text-sm font-medium text-text-secondary">
                Error Details
              </summary>
              <pre className="mt-2 overflow-auto rounded-lg bg-bg-tertiary p-4 text-xs text-text-muted">
                {this.state.error && this.state.error.toString()}
                <br />
                {this.state.errorInfo.componentStack}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}
