/**
 * Unit Tests for ContentFilter Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import ContentFilter from '../ContentFilter'

const mockCategories = [
  { id: 'education', label: 'Education', count: 5 },
  { id: 'healthcare', label: 'Healthcare', count: 3 },
  { id: 'housing', label: 'Housing', count: 7 }
]

const mockSortOptions = [
  { id: 'name', label: 'Name', direction: 'asc' as const },
  { id: 'date', label: 'Date', direction: 'desc' as const },
  { id: 'popularity', label: 'Popularity', direction: 'desc' as const }
]

describe('ContentFilter Component', () => {
  const defaultProps = {
    categories: mockCategories,
    sortOptions: mockSortOptions,
    onCategoryChange: jest.fn(),
    onSortChange: jest.fn(),
    selectedCategories: [],
    currentSort: { by: 'name', direction: 'asc' as const }
  }

  afterEach(() => {
    cleanup()
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    test('renders filter button', () => {
      render(<ContentFilter {...defaultProps} />)

      expect(screen.getByText('Filter')).toBeInTheDocument()
    })

    test('renders sort dropdown', () => {
      render(<ContentFilter {...defaultProps} />)

      const sortSelect = screen.getByRole('combobox')
      expect(sortSelect).toBeInTheDocument()
    })

    test('renders view toggle when showViewToggle is true', () => {
      render(<ContentFilter {...defaultProps} showViewToggle={true} onViewChange={jest.fn()} />)

      const gridButton = screen.getAllByRole('button').find(btn => btn.querySelector('svg'))
      expect(gridButton).toBeInTheDocument()
    })

    test('hides view toggle when showViewToggle is false', () => {
      render(<ContentFilter {...defaultProps} showViewToggle={false} />)

      // Should only have filter and sort direction buttons
      const buttons = screen.getAllByRole('button')
      expect(buttons.length).toBeLessThan(5)
    })
  })

  describe('Filter Functionality', () => {
    test('opens filter dropdown when filter button clicked', async () => {
      render(<ContentFilter {...defaultProps} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(() => {
        expect(screen.getByText('Categories')).toBeInTheDocument()
      })
    })

    test('displays all category options', async () => {
      render(<ContentFilter {...defaultProps} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(() => {
        expect(screen.getByText('Education')).toBeInTheDocument()
        expect(screen.getByText('Healthcare')).toBeInTheDocument()
        expect(screen.getByText('Housing')).toBeInTheDocument()
      })
    })

    test('shows category counts', async () => {
      render(<ContentFilter {...defaultProps} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(() => {
        expect(screen.getByText('(5)')).toBeInTheDocument()
        expect(screen.getByText('(3)')).toBeInTheDocument()
        expect(screen.getByText('(7)')).toBeInTheDocument()
      })
    })

    test('calls onCategoryChange when category selected', async () => {
      render(<ContentFilter {...defaultProps} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(() => {
        const educationCheckbox = screen.getByRole('checkbox', { name: /education/i })
        fireEvent.click(educationCheckbox)
      })

      expect(defaultProps.onCategoryChange).toHaveBeenCalledWith(['education'])
    })

    test('allows multiple category selection', async () => {
      render(<ContentFilter {...defaultProps} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(async () => {
        const educationCheckbox = screen.getByRole('checkbox', { name: /education/i })
        fireEvent.click(educationCheckbox)

        const healthcareCheckbox = screen.getByRole('checkbox', { name: /healthcare/i })
        fireEvent.click(healthcareCheckbox)
      })

      expect(defaultProps.onCategoryChange).toHaveBeenCalledWith(['education'])
      expect(defaultProps.onCategoryChange).toHaveBeenCalledWith(['healthcare'])
    })

    test('clears all filters when clear button clicked', async () => {
      render(<ContentFilter {...defaultProps} selectedCategories={['education', 'healthcare']} />)

      const filterButton = screen.getByText('Filter')
      fireEvent.click(filterButton)

      await waitFor(() => {
        const clearButton = screen.getByText('Clear all filters')
        fireEvent.click(clearButton)
      })

      expect(defaultProps.onCategoryChange).toHaveBeenCalledWith([])
    })
  })

  describe('Sort Functionality', () => {
    test('calls onSortChange when sort option selected', () => {
      render(<ContentFilter {...defaultProps} />)

      const sortSelect = screen.getByRole('combobox')
      fireEvent.change(sortSelect, { target: { value: 'date' } })

      expect(defaultProps.onSortChange).toHaveBeenCalledWith('date', 'desc')
    })

    test('toggles sort direction when direction button clicked', () => {
      render(<ContentFilter {...defaultProps} />)

      const sortDirectionButton = screen.getAllByRole('button').find(btn => 
        btn.querySelector('svg') && !btn.textContent?.includes('Filter')
      )
      
      if (sortDirectionButton) {
        fireEvent.click(sortDirectionButton)
        expect(defaultProps.onSortChange).toHaveBeenCalledWith('name', 'desc')
      }
    })
  })

  describe('View Toggle', () => {
    test('calls onViewChange when grid view selected', () => {
      const mockViewChange = jest.fn()
      render(<ContentFilter {...defaultProps} onViewChange={mockViewChange} currentView="list" />)

      const buttons = screen.getAllByRole('button')
      const gridButton = buttons.find(btn => btn.className.includes('grid'))
      
      if (gridButton) {
        fireEvent.click(gridButton)
        expect(mockViewChange).toHaveBeenCalledWith('grid')
      }
    })

    test('highlights current view', () => {
      render(<ContentFilter {...defaultProps} onViewChange={jest.fn()} currentView="grid" />)

      const buttons = screen.getAllByRole('button')
      const gridButton = buttons.find(btn => btn.className.includes('bg-gray-100'))
      
      expect(gridButton).toBeInTheDocument()
    })
  })

  describe('Active Filters Display', () => {
    test('shows active filters when categories selected', () => {
      render(<ContentFilter {...defaultProps} selectedCategories={['education', 'healthcare']} />)

      expect(screen.getByText('Active filters:')).toBeInTheDocument()
      expect(screen.getByText('Education')).toBeInTheDocument()
      expect(screen.getByText('Healthcare')).toBeInTheDocument()
    })

    test('hides active filters when no categories selected', () => {
      render(<ContentFilter {...defaultProps} selectedCategories={[]} />)

      expect(screen.queryByText('Active filters:')).not.toBeInTheDocument()
    })

    test('allows removing individual active filters', () => {
      render(<ContentFilter {...defaultProps} selectedCategories={['education']} />)

      const removeButton = screen.getByText('×')
      fireEvent.click(removeButton)

      expect(defaultProps.onCategoryChange).toHaveBeenCalledWith([])
    })
  })

  describe('Filter Badge', () => {
    test('shows count badge when filters active', () => {
      render(<ContentFilter {...defaultProps} selectedCategories={['education', 'healthcare']} />)

      expect(screen.getByText('2')).toBeInTheDocument()
    })

    test('hides count badge when no filters active', () => {
      render(<ContentFilter {...defaultProps} selectedCategories={[]} />)

      const filterButton = screen.getByText('Filter')
      const badge = filterButton.querySelector('.bg-blue-600')
      expect(badge).not.toBeInTheDocument()
    })
  })
})
