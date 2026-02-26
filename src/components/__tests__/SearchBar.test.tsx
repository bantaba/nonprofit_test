/**
 * Unit Tests for SearchBar Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import SearchBar from '../SearchBar'

const mockResults = [
  {
    id: '1',
    title: 'Education Support Program',
    description: 'Helping students succeed in their academic journey',
    category: 'Programs',
    href: '/programs/education',
    type: 'program' as const
  },
  {
    id: '2',
    title: 'Healthcare Navigation',
    description: 'Guiding families through healthcare systems',
    category: 'Services',
    href: '/programs/healthcare',
    type: 'service' as const
  },
  {
    id: '3',
    title: 'About Our Mission',
    description: 'Learn about our commitment to community welfare',
    category: 'About',
    href: '/about',
    type: 'page' as const
  }
]

describe('SearchBar Component', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Rendering', () => {
    test('renders search input with placeholder', () => {
      render(<SearchBar />)

      const input = screen.getByPlaceholderText(/search programs/i)
      expect(input).toBeInTheDocument()
    })

    test('renders with custom placeholder', () => {
      render(<SearchBar placeholder="Custom search text" />)

      expect(screen.getByPlaceholderText('Custom search text')).toBeInTheDocument()
    })

    test('renders filter buttons when showFilters is true', () => {
      render(<SearchBar showFilters={true} />)

      expect(screen.getByText('Filter by:')).toBeInTheDocument()
      expect(screen.getByText('All')).toBeInTheDocument()
      expect(screen.getByText('Programs')).toBeInTheDocument()
    })

    test('hides filters when showFilters is false', () => {
      render(<SearchBar showFilters={false} />)

      expect(screen.queryByText('Filter by:')).not.toBeInTheDocument()
    })
  })

  describe('Search Functionality', () => {
    test('updates input value on typing', () => {
      render(<SearchBar />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      expect(input).toHaveValue('education')
    })

    test('shows clear button when query is not empty', () => {
      render(<SearchBar />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'test' } })

      const clearButton = screen.getByRole('button')
      expect(clearButton).toBeInTheDocument()
    })

    test('clears search when clear button clicked', () => {
      render(<SearchBar />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'test' } })

      const clearButton = screen.getByRole('button')
      fireEvent.click(clearButton)

      expect(input).toHaveValue('')
    })

    test('calls onSearch callback with query', async () => {
      const mockOnSearch = jest.fn()
      render(<SearchBar onSearch={mockOnSearch} results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalledWith('education', ['All'])
      })
    })
  })

  describe('Search Results', () => {
    test('displays results when query matches', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      await waitFor(() => {
        expect(screen.getByText('Education Support Program')).toBeInTheDocument()
      })
    })

    test('filters results based on query', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'healthcare' } })

      await waitFor(() => {
        expect(screen.getByText('Healthcare Navigation')).toBeInTheDocument()
        expect(screen.queryByText('Education Support Program')).not.toBeInTheDocument()
      })
    })

    test('shows no results message when no matches', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'nonexistent' } })

      await waitFor(() => {
        expect(screen.getByText(/no results found/i)).toBeInTheDocument()
      })
    })

    test('hides results when query is empty', () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'test' } })
      fireEvent.change(input, { target: { value: '' } })

      expect(screen.queryByText('Education Support Program')).not.toBeInTheDocument()
    })
  })

  describe('Filter Functionality', () => {
    test('filters results by category', async () => {
      render(<SearchBar results={mockResults} showFilters={true} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'program' } })

      await waitFor(() => {
        expect(screen.getByText('Education Support Program')).toBeInTheDocument()
      })

      // Click Programs filter
      const programsFilter = screen.getByText('Programs')
      fireEvent.click(programsFilter)

      await waitFor(() => {
        expect(screen.getByText('Education Support Program')).toBeInTheDocument()
        expect(screen.queryByText('About Our Mission')).not.toBeInTheDocument()
      })
    })

    test('selecting All filter shows all results', async () => {
      render(<SearchBar results={mockResults} showFilters={true} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'a' } })

      // Select specific filter first
      const programsFilter = screen.getByText('Programs')
      fireEvent.click(programsFilter)

      // Then select All
      const allFilter = screen.getByText('All')
      fireEvent.click(allFilter)

      await waitFor(() => {
        expect(screen.getByText('Education Support Program')).toBeInTheDocument()
        expect(screen.getByText('Healthcare Navigation')).toBeInTheDocument()
      })
    })

    test('toggles filter selection', async () => {
      render(<SearchBar results={mockResults} showFilters={true} />)

      const programsFilter = screen.getByText('Programs')
      
      // Click to select
      fireEvent.click(programsFilter)
      expect(programsFilter).toHaveClass('bg-blue-600')

      // Click to deselect
      fireEvent.click(programsFilter)
      expect(programsFilter).toHaveClass('bg-gray-100')
    })
  })

  describe('Result Display', () => {
    test('displays result title and description', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      await waitFor(() => {
        expect(screen.getByText('Education Support Program')).toBeInTheDocument()
        expect(screen.getByText(/helping students succeed/i)).toBeInTheDocument()
      })
    })

    test('displays category badge for each result', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      await waitFor(() => {
        expect(screen.getByText('Programs')).toBeInTheDocument()
      })
    })

    test('result links have correct href', async () => {
      render(<SearchBar results={mockResults} />)

      const input = screen.getByPlaceholderText(/search/i)
      fireEvent.change(input, { target: { value: 'education' } })

      await waitFor(() => {
        const link = screen.getByText('Education Support Program').closest('a')
        expect(link).toHaveAttribute('href', '/programs/education')
      })
    })
  })
})
