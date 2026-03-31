import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('applies primary variant styles by default', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('bg-accent-primary')
  })

  it('applies secondary variant styles', () => {
    render(<Button variant="secondary">Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('bg-bg-secondary')
  })

  it('applies danger variant styles', () => {
    render(<Button variant="danger">Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('bg-status-error')
  })

  it('applies small size styles', () => {
    render(<Button size="sm">Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('px-3', 'py-1.5', 'text-sm')
  })

  it('applies large size styles', () => {
    render(<Button size="lg">Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('px-6', 'py-3', 'text-base')
  })

  it('applies custom className', () => {
    render(<Button className="custom-class">Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toHaveClass('custom-class')
  })

  it('has disabled attribute when disabled', () => {
    render(<Button disabled>Click me</Button>)
    const button = screen.getByText('Click me')
    expect(button).toBeDisabled()
  })

  it('has correct aria-label when provided', () => {
    render(<Button aria-label="Custom label">Click me</Button>)
    const button = screen.getByLabelText('Custom label')
    expect(button).toBeInTheDocument()
  })
})
