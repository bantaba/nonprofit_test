/**
 * Property-Based Tests for Navigation Interaction Feedback
 * Feature: modern-react-rebuild, Property 3: Navigation interaction feedback
 * Validates: Requirements 1.5
 */

import { render, screen, fireEvent, cleanup, within } from '@testing-library/react'
import * as fc from 'fast-check'
import Navbar from '../Navbar'
import LoadingProgress from '../LoadingProgress'
import Breadcrumb from '../Breadcrumb'
import { Button } from '../ui'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en',
}))

// Mock next/navigation with controllable pathname
let mockPathname = '/'
