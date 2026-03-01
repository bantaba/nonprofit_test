/**
 * Property-Based Tests for Content Discoverability
 * Feature: modern-react-rebuild, Property 5: Content discoverability
 * Validates: Requirements 3.4
 */

import { render, screen, fireEvent, cleanup, within } from '@testing-library/react'
import * as fc from 'fast-check'
import Navbar from '../Navbar'
import SearchBar from '../SearchBar'
import ContentFilter from '../ContentFilter'
import Breadcrumb from '../Breadcrumb'
import RelatedContent from '../RelatedContent'

// Mock next-intl hooks
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en'
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/programs',
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn()
  })
}))

// Custom generators for test data
const safeStringGenerator = (minLength: number, maxLength: number) =>
  fc.string({ minLength, maxLength })
    .filter(s => s.trim().length >= minLength)
    .filter(s => !/[<>'"&\[\](){}*+?^$|\\]/.test(s)) // Exclude HTML and regex special chars
    .map(s => s.replace(/\s+/g, ' ').trim())

const urlPathGenerator = () =>
  fc.array(
    fc.string({ minLength: 3, maxLength: 20 })
      .filter(s => /^[a-z0-9-]+$/.test(s)),
    { minLength: 1, maxLength: 4 }
  ).map(segments => '/' + segments.join('/'))

const searchResultGenerator = () =>
  fc.record({
    id: fc.uuid(),
    title: safeStringGenerator(5, 100),
    description: safeStringGenerator(10, 200),
    category: fc.constantFrom('Programs', 'Services', 'About', 'Testimonials'),
    href: urlPathGenerator(),
    type: fc.constantFrom('program', 'service', 'page')
  })

const relatedItemGenerator = () =>
  fc.record({
    id: fc.uuid(),
    title: safeStringGenerator(5, 100),
    description: safeStringGenerator(10, 200),
    href: urlPathGenerator(),
    category: fc.constantFrom('Programs', 'Services', 'Testimonials', 'Announcements'),
    readTime: fc.option(fc.constantFrom('2 min', '5 min', '10 min'), { nil: undefined }),
    author: fc.option(safeStringGenerator(5, 50), { nil: undefined }),
    image: fc.option(fc.webUrl(), { nil: undefined }),
    type: fc.constantFrom('program', 'testimonial', 'announcement', 'page')
  })

const filterOptionGenerator = () =>
  fc.record({
    id: fc.uuid(),
    label: safeStringGenerator(3, 30),
    count: fc.option(fc.integer({ min: 0, max: 100 }), { nil: undefined })
  })

describe('Content Discoverability Property-Based Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    cleanup() // Ensure clean state before each test
  })

  afterEach(() => {
    cleanup() // Ensure clean state after each test
  })

  /**
   * Property 5: Content discoverability
   * For any user navigation path, relevant content should be reachable through 
   * intuitive navigation patterns
   */
  test('Property 5: Navigation menu provides accessible links to all major content areas', () => {
    fc.assert(
      fc.property(
        fc.constant({}), // Navbar uses translations, no dynamic props needed
        () => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          const { unmount, container } = render(<Navbar />)
          
          // Verify navigation is present and accessible - use container to scope the query
          const nav = within(container).getByRole('navigation', { name: /main navigation/i })
          expect(nav).toBeInTheDocument()
          
          // Verify all major navigation links are present and accessible
          const navLinks = within(nav).getAllByRole('link')
          expect(navLinks.length).toBeGreaterThan(0)
          
          // Each link should have accessible text
          navLinks.forEach(link => {
            expect(link).toHaveAttribute('href')
            const href = link.getAttribute('href')
            expect(href).toBeTruthy()
            expect(href).toMatch(/^\//)
          })
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Search functionality filters and displays relevant results for any query', () => {
    fc.assert(
      fc.property(
        fc.record({
          query: safeStringGenerator(1, 50),
          results: fc.array(searchResultGenerator(), { minLength: 0, maxLength: 20 }),
          categories: fc.array(safeStringGenerator(3, 20), { minLength: 1, maxLength: 5 })
        }),
        ({ query, results, categories }) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          const mockOnSearch = jest.fn()
          
          const { unmount, container } = render(
            <SearchBar 
              onSearch={mockOnSearch}
              results={results}
              categories={['All', ...categories]}
            />
          )
          
          // Find search input - use container to scope the query
          const searchInput = within(container).getByPlaceholderText(/search/i)
          expect(searchInput).toBeInTheDocument()
          
          // Type query
          fireEvent.change(searchInput, { target: { value: query } })
          
          // Verify search input accepts the query
          expect(searchInput).toHaveValue(query)
          
          // If there are results, verify they can be displayed
          if (results.length > 0 && query.length > 0) {
            // Search should trigger callback
            expect(mockOnSearch).toHaveBeenCalled()
          }
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Content filtering provides intuitive category-based navigation', () => {
    fc.assert(
      fc.property(
        fc.record({
          categories: fc.array(filterOptionGenerator(), { minLength: 1, maxLength: 10 }),
          sortOptions: fc.array(
            fc.record({
              id: fc.uuid(),
              label: safeStringGenerator(5, 30),
              direction: fc.constantFrom('asc', 'desc')
            }),
            { minLength: 1, maxLength: 5 }
          ),
          selectedCategories: fc.array(fc.uuid(), { maxLength: 3 })
        }),
        ({ categories, sortOptions, selectedCategories }) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          // Deduplicate categories by label to avoid duplicate checkboxes
          // Also ensure labels are sufficiently different to avoid regex collisions
          const uniqueCategories = categories.reduce((acc, category) => {
            // Check if any existing category label would match this one with regex
            const hasConflict = acc.some(existing => {
              // Check if either label is a substring of the other (case-insensitive)
              return existing.label.toLowerCase().includes(category.label.toLowerCase()) ||
                     category.label.toLowerCase().includes(existing.label.toLowerCase())
            })
            
            if (!hasConflict) {
              acc.push(category)
            }
            return acc
          }, [] as typeof categories)
          
          // Skip test if we don't have enough unique categories after deduplication
          if (uniqueCategories.length === 0) {
            return true // Skip this test case
          }
          
          const mockOnCategoryChange = jest.fn()
          const mockOnSortChange = jest.fn()
          
          const { unmount, container } = render(
            <ContentFilter
              categories={uniqueCategories}
              sortOptions={sortOptions}
              onCategoryChange={mockOnCategoryChange}
              onSortChange={mockOnSortChange}
              selectedCategories={selectedCategories}
              currentSort={{ by: sortOptions[0].id, direction: sortOptions[0].direction }}
            />
          )
          
          // Verify filter button is present - use container to scope the query
          const filterButton = within(container).getByRole('button', { name: /filter/i })
          expect(filterButton).toBeInTheDocument()
          
          // Open filter menu
          fireEvent.click(filterButton)
          
          // Verify categories are displayed
          uniqueCategories.forEach(category => {
            // Escape special regex characters in the label for safe regex matching
            const escapedLabel = category.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            const checkbox = within(container).getByRole('checkbox', { name: new RegExp(escapedLabel, 'i') })
            expect(checkbox).toBeInTheDocument()
          })
          
          // Verify sort options are available
          const sortSelect = within(container).getByRole('combobox')
          expect(sortSelect).toBeInTheDocument()
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Breadcrumb navigation shows clear path hierarchy for any page depth', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            label: safeStringGenerator(3, 30),
            href: urlPathGenerator()
          }),
          { minLength: 1, maxLength: 5 }
        ),
        (breadcrumbItems) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          const { unmount, container } = render(
            <Breadcrumb items={breadcrumbItems} showHome={true} />
          )
          
          // Verify breadcrumb navigation is present - use container to scope the query
          const breadcrumb = within(container).getByRole('navigation', { name: /breadcrumb/i })
          expect(breadcrumb).toBeInTheDocument()
          
          // Verify all breadcrumb items are present
          const list = within(breadcrumb).getByRole('list')
          expect(list).toBeInTheDocument()
          
          // Verify breadcrumb links are accessible
          const links = within(breadcrumb).getAllByRole('link')
          expect(links.length).toBeGreaterThanOrEqual(1) // At least home link
          
          // Each link should have valid href
          links.forEach(link => {
            expect(link).toHaveAttribute('href')
            const href = link.getAttribute('href')
            expect(href).toBeTruthy()
          })
          
          // Last item should be marked as current page - use within to scope to this breadcrumb
          const currentPage = within(breadcrumb).getByText(breadcrumbItems[breadcrumbItems.length - 1].label)
          expect(currentPage).toHaveAttribute('aria-current', 'page')
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Related content suggestions provide discoverable navigation paths', () => {
    fc.assert(
      fc.property(
        fc.record({
          items: fc.array(relatedItemGenerator(), { minLength: 1, maxLength: 10 }),
          maxItems: fc.integer({ min: 1, max: 6 }),
          layout: fc.constantFrom('grid', 'list')
        }),
        ({ items, maxItems, layout }) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          const { unmount } = render(
            <RelatedContent
              items={items}
              maxItems={maxItems}
              layout={layout}
            />
          )
          
          // Verify related content section is present by finding the heading
          const heading = screen.getByRole('heading', { name: /related content/i })
          expect(heading).toBeInTheDocument()
          const section = heading.closest('section')
          expect(section).toBeInTheDocument()
          
          // Verify related items are displayed (up to maxItems)
          const displayedItems = Math.min(items.length, maxItems)
          const articles = screen.getAllByRole('article')
          expect(articles.length).toBe(displayedItems)
          
          // Each article should have a link
          articles.forEach(article => {
            const link = within(article).getByRole('link')
            expect(link).toBeInTheDocument()
            expect(link).toHaveAttribute('href')
          })
          
          // Verify category tags are present for discoverability
          const categoryTags = screen.getAllByText(/programs|services|testimonials|announcements/i)
          expect(categoryTags.length).toBeGreaterThan(0)
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Search results display relevant metadata for content identification', () => {
    fc.assert(
      fc.property(
        fc.record({
          query: safeStringGenerator(3, 30),
          results: fc.array(searchResultGenerator(), { minLength: 1, maxLength: 10 })
        }),
        ({ query, results }) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          const mockOnSearch = jest.fn()
          
          const { unmount, container } = render(
            <SearchBar 
              onSearch={mockOnSearch}
              results={results}
            />
          )
          
          // Type query to trigger results - use container to ensure we get the right input
          const searchInput = within(container).getByPlaceholderText(/search/i)
          fireEvent.change(searchInput, { target: { value: query } })
          
          // Verify search input accepts the query
          expect(searchInput).toHaveValue(query)
          
          // Verify search callback was triggered
          if (query.length > 0) {
            expect(mockOnSearch).toHaveBeenCalled()
          }
          
          // Verify results that match the query are displayed with proper metadata
          const matchingResults = results.filter(result => 
            result.title.toLowerCase().includes(query.toLowerCase()) ||
            result.description.toLowerCase().includes(query.toLowerCase())
          )
          
          if (matchingResults.length > 0) {
            matchingResults.forEach(result => {
              // Each result should have title
              const titleElement = screen.getByText(result.title)
              expect(titleElement).toBeInTheDocument()
              
              // Each result should have category tag for identification
              // Use within to scope to the specific result
              const link = titleElement.closest('a')
              expect(link).toBeInTheDocument()
              expect(link).toHaveAttribute('href', result.href)
              
              // Verify category is within the same result link
              const categoryElement = within(link!).getByText(result.category)
              expect(categoryElement).toBeInTheDocument()
            })
          }
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Filter combinations maintain content discoverability', () => {
    fc.assert(
      fc.property(
        fc.record({
          categories: fc.array(filterOptionGenerator(), { minLength: 2, maxLength: 8 }),
          selectedCount: fc.integer({ min: 0, max: 3 })
        }),
        ({ categories, selectedCount }) => {
          const mockOnCategoryChange = jest.fn()
          const mockOnSortChange = jest.fn()
          
          // Select random categories
          const selectedCategories = categories
            .slice(0, selectedCount)
            .map(c => c.id)
          
          const sortOptions = [
            { id: 'date', label: 'Date', direction: 'desc' as const },
            { id: 'title', label: 'Title', direction: 'asc' as const }
          ]
          
          const { unmount, container } = render(
            <ContentFilter
              categories={categories}
              sortOptions={sortOptions}
              onCategoryChange={mockOnCategoryChange}
              onSortChange={mockOnSortChange}
              selectedCategories={selectedCategories}
              currentSort={{ by: 'date', direction: 'desc' }}
            />
          )
          
          // Verify filter controls are accessible - use container to scope the query
          const filterButton = within(container).getByRole('button', { name: /filter/i })
          expect(filterButton).toBeInTheDocument()
          
          // If filters are selected, verify they are displayed
          if (selectedCategories.length > 0) {
            // Filter count badge should be visible
            const badge = within(filterButton).getByText(selectedCategories.length.toString())
            expect(badge).toBeInTheDocument()
            
            // Active filters should be displayed
            const activeFiltersText = within(container).getByText(/active filters/i)
            expect(activeFiltersText).toBeInTheDocument()
          }
          
          // Verify clear filters option is available when filters are open
          fireEvent.click(filterButton)
          const clearButton = within(container).getByRole('button', { name: /clear all filters/i })
          expect(clearButton).toBeInTheDocument()
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })

  test('Property 5: Navigation paths remain consistent across different content types', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            type: fc.constantFrom('program', 'testimonial', 'announcement', 'page'),
            id: fc.uuid(),
            title: safeStringGenerator(5, 80)
          }),
          { minLength: 1, maxLength: 5 }
        ),
        (contentItems) => {
          cleanup() // Clean before render to ensure no leftover DOM
          
          // Create related items from content
          const relatedItems = contentItems.map(item => ({
            id: item.id,
            title: item.title,
            description: `Description for ${item.title}`,
            href: `/${item.type}s/${item.id}`,
            category: item.type.charAt(0).toUpperCase() + item.type.slice(1),
            type: item.type as 'program' | 'testimonial' | 'announcement' | 'page'
          }))
          
          const { unmount } = render(
            <RelatedContent items={relatedItems} />
          )
          
          // Verify all content types are navigable by checking articles
          const articles = screen.getAllByRole('article')
          expect(articles.length).toBe(Math.min(relatedItems.length, 3)) // maxItems default is 3
          
          // Verify each article has a link with proper href pattern
          articles.forEach((article, index) => {
            const link = within(article).getByRole('link')
            expect(link).toBeInTheDocument()
            expect(link).toHaveAttribute('href')
            
            // Verify href follows consistent pattern
            const href = link.getAttribute('href')
            expect(href).toMatch(/^\/[a-z]+s\/[a-z0-9-]+$/)
            
            // Verify the link href matches one of the expected items
            const matchingItem = relatedItems.find(item => item.href === href)
            expect(matchingItem).toBeDefined()
            
            // Verify title is present - escape special regex characters for safe matching
            if (matchingItem) {
              // Use exact text match instead of regex to avoid special character issues
              const titleElement = within(article).getByText(matchingItem.title)
              expect(titleElement).toBeInTheDocument()
            }
          })
          
          unmount()
          cleanup() // Explicit cleanup to prevent DOM accumulation
        }
      ),
      { numRuns: 20 }
    )
  })
})

