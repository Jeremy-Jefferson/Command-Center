import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Card from './Card'

describe('Card', () => {
  it('renders children correctly', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies default padding', () => {
    render(<Card>Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('p-6')
  })

  it('applies small padding', () => {
    render(<Card padding="sm">Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('p-4')
  })

  it('applies large padding', () => {
    render(<Card padding="lg">Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('p-8')
  })

  it('applies no padding', () => {
    render(<Card padding="none">Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).not.toHaveClass('p-4', 'p-6', 'p-8')
  })

  it('applies hover styles when hover prop is true', () => {
    render(<Card hover>Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('hover:border-border-default', 'transition-colors')
  })

  it('does not apply hover styles by default', () => {
    render(<Card>Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).not.toHaveClass('hover:border-border-default')
  })

  it('applies custom className', () => {
    render(<Card className="custom-class">Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('custom-class')
  })

  it('has correct base styles', () => {
    render(<Card>Content</Card>)
    const card = screen.getByText('Content').parentElement
    expect(card).toHaveClass('bg-bg-secondary', 'border', 'border-border-subtle', 'rounded-xl')
  })

  it('renders multiple children', () => {
    render(
      <Card>
        <h2>Title</h2>
        <p>Description</p>
      </Card>
    )
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
  })
})
