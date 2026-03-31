import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Icon from './Icon'

describe('Icon', () => {
  it('renders with valid icon name', () => {
    render(<Icon name="home" />)
    const icon = screen.getByRole('img', { hidden: true })
    expect(icon).toBeInTheDocument()
  })

  it('applies correct size classes', () => {
    const { rerender } = render(<Icon name="home" size="xs" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('h-3', 'w-3')

    rerender(<Icon name="home" size="sm" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('h-4', 'w-4')

    rerender(<Icon name="home" size="md" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('h-5', 'w-5')

    rerender(<Icon name="home" size="lg" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('h-6', 'w-6')

    rerender(<Icon name="home" size="xl" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('h-8', 'w-8')
  })

  it('applies custom className', () => {
    render(<Icon name="home" className="custom-class" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveClass('custom-class')
  })

  it('returns null for invalid icon name', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(<Icon name="invalid-icon" />)
    expect(screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument()
    expect(consoleSpy).toHaveBeenCalledWith('Icon "invalid-icon" not found')
    consoleSpy.mockRestore()
  })

  it('has aria-hidden attribute', () => {
    render(<Icon name="home" />)
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders different icon types', () => {
    const { rerender } = render(<Icon name="home" />)
    expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument()

    rerender(<Icon name="analytics" />)
    expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument()

    rerender(<Icon name="folder" />)
    expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument()

    rerender(<Icon name="users" />)
    expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument()

    rerender(<Icon name="settings" />)
    expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument()
  })
})
