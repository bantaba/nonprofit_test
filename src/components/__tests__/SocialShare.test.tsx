/**
 * Property-Based Tests for Social Sharing Functionality
 * Feature: modern-react-rebuild, Property 6: Social sharing functionality
 * Validates: Requirements 4.4
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import * as fc from 'fast-check'
import SocialShare from '../SocialShare'
import { generateShareableUrl } from '@/lib/metadata'

// Mock window.open for testing
const mockWindowOpen = jest.fn()
Object.defineProperty(window, 'open', {
  writable: true,
  value: mockWindowOpen,
})

// Mock navigator.clipboard for testing
const mockClipboard = {
  writeText: jest.fn(() => Promise.resolve()),
}
Object.defineProperty(navigator, 'clipboard', {
  writable: true,
  value: mockClipboard,
})

describe('SocialShare Property-Based Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 6: Social sharing functionality
   * For any shareable content item, social sharing mechanisms should generate 
   * proper metadata and sharing URLs
   */
  test('Property 6: Social sharing URLs are properly formatted for all valid inputs', () => {
    fc.assert(
      fc.property(
        fc.record({
          url: fc.webUrl(),
          title: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
          description: fc.string({ maxLength: 200 }),
          hashtags: fc.array(fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0), { maxLength: 5 })
        }),
        async (props) => {
          const { unmount } = render(<SocialShare {...props} />)
          
          // Click to open share menu - use getAllByLabelText to handle multiple elements
          const shareButtons = screen.getAllByLabelText('Share content')
          const shareButton = shareButtons[0] // Use the first one
          fireEvent.click(shareButton)
          
          // Wait for the menu to appear
          await waitFor(() => {
            expect(screen.getByText('Share on Facebook')).toBeInTheDocument()
          })
          
          // Verify all social platform buttons are present
          expect(screen.getByText('Share on Facebook')).toBeInTheDocument()
          expect(screen.getByText('Share on Twitter')).toBeInTheDocument()
          expect(screen.getByText('Share on LinkedIn')).toBeInTheDocument()
          expect(screen.getByText('Copy Link')).toBeInTheDocument()
          
          // Test Facebook share URL generation
          const facebookButton = screen.getByText('Share on Facebook')
          fireEvent.click(facebookButton)
          
          expect(mockWindowOpen).toHaveBeenCalledWith(
            expect.stringContaining('facebook.com/sharer/sharer.php'),
            'share-window',
            'width=600,height=400,scrollbars=yes,resizable=yes'
          )
          
          // Verify URL encoding is proper
          const lastCall = mockWindowOpen.mock.calls[mockWindowOpen.mock.calls.length - 1]
          const shareUrl = lastCall[0]
          expect(shareUrl).toContain(encodeURIComponent(props.url))
          
          unmount()
        }
      ),
      { numRuns: 3 }
    )
  })

  test('Property 6: Copy link functionality works for all valid URLs', () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
        async (url, title) => {
          const { unmount } = render(<SocialShare url={url} title={title} />)
          
          // Click to open share menu - use getAllByLabelText to handle multiple elements
          const shareButtons = screen.getAllByLabelText('Share content')
          const shareButton = shareButtons[0] // Use the first one
          fireEvent.click(shareButton)
          
          // Wait for the menu to appear and then click copy link button
          await waitFor(() => {
            expect(screen.getByText('Copy Link')).toBeInTheDocument()
          })
          
          const copyButton = screen.getByText('Copy Link')
          fireEvent.click(copyButton)
          
          // Verify clipboard.writeText was called with correct URL
          await waitFor(() => {
            expect(mockClipboard.writeText).toHaveBeenCalledWith(url)
          })
          
          // Verify feedback is shown
          await waitFor(() => {
            expect(screen.getByText('Copied!')).toBeInTheDocument()
          })
          
          unmount()
        }
      ),
      { numRuns: 3 }
    )
  })

  test('Property 6: Shareable URL generation includes proper tracking parameters', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.startsWith('/')),
        fc.record({
          utm_campaign: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0),
          utm_content: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0)
        }),
        (path, params) => {
          const shareableUrl = generateShareableUrl(path, params)
          
          // Verify URL is properly formatted
          expect(() => new URL(shareableUrl)).not.toThrow()
          
          const url = new URL(shareableUrl)
          
          // Verify default tracking parameters are present
          expect(url.searchParams.get('utm_source')).toBe('social_share')
          expect(url.searchParams.get('utm_medium')).toBe('social')
          
          // Verify custom parameters are included
          expect(url.searchParams.get('utm_campaign')).toBe(params.utm_campaign)
          expect(url.searchParams.get('utm_content')).toBe(params.utm_content)
          
          // Verify path is preserved (URL constructor normalizes paths)
          expect(url.pathname).toBe(path.trim())
        }
      ),
      { numRuns: 5 }
    )
  })

  test('Property 6: Social share component handles different sizes correctly', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('sm', 'md', 'lg'),
        fc.webUrl(),
        fc.string({ minLength: 1, maxLength: 100 }),
        (size, url, title) => {
          const { unmount } = render(<SocialShare url={url} title={title} size={size} />)
          
          const shareButtons = screen.getAllByLabelText('Share content')
          const shareButton = shareButtons[0] // Use the first one
          
          // Verify button has appropriate size classes
          const expectedSizeClass = size === 'sm' ? 'w-8 h-8' : 
                                   size === 'md' ? 'w-10 h-10' : 'w-12 h-12'
          
          expect(shareButton).toHaveClass(expectedSizeClass)
          
          unmount()
        }
      ),
      { numRuns: 3 }
    )
  })

  test('Property 6: Hashtags are properly formatted in Twitter share URLs', () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
        fc.array(fc.string({ minLength: 1, maxLength: 15 }).filter(s => /^[a-zA-Z0-9_]+$/.test(s)), { minLength: 1, maxLength: 3 }),
        async (url, title, hashtags) => {
          const { unmount } = render(<SocialShare url={url} title={title} hashtags={hashtags} />)
          
          // Click to open share menu
          const shareButtons = screen.getAllByLabelText('Share content')
          const shareButton = shareButtons[0] // Use the first one
          fireEvent.click(shareButton)
          
          // Wait for the menu to appear and then click Twitter share button
          await waitFor(() => {
            expect(screen.getByText('Share on Twitter')).toBeInTheDocument()
          })
          
          const twitterButton = screen.getByText('Share on Twitter')
          fireEvent.click(twitterButton)
          
          // Verify Twitter URL contains hashtags
          expect(mockWindowOpen).toHaveBeenCalledWith(
            expect.stringContaining('twitter.com/intent/tweet'),
            'share-window',
            'width=600,height=400,scrollbars=yes,resizable=yes'
          )
          
          const lastCall = mockWindowOpen.mock.calls[mockWindowOpen.mock.calls.length - 1]
          const shareUrl = lastCall[0]
          
          // Verify hashtags are included in the URL
          hashtags.forEach(hashtag => {
            expect(shareUrl).toContain(hashtag)
          })
          
          unmount()
        }
      ),
      { numRuns: 3 }
    )
  })
})