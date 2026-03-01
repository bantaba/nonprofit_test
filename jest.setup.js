import '@testing-library/jest-dom'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: (namespace) => (key) => `${namespace}.${key}`,
  useLocale: () => 'en',
  useMessages: () => ({}),
  NextIntlClientProvider: ({ children }) => children,
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => '/test-path',
  useSearchParams: () => new URLSearchParams(),
}))

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, className, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={src} alt={alt} className={className} {...props} />
  ),
}))

// Mock framer-motion for consistent testing
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, ...props }) => (
      <div className={className} {...props}>{children}</div>
    ),
    h1: ({ children, className, ...props }) => (
      <h1 className={className} {...props}>{children}</h1>
    ),
    h2: ({ children, className, ...props }) => (
      <h2 className={className} {...props}>{children}</h2>
    ),
    p: ({ children, className, ...props }) => (
      <p className={className} {...props}>{children}</p>
    ),
    section: ({ children, className, ...props }) => (
      <section className={className} {...props}>{children}</section>
    ),
    button: ({ children, className, ...props }) => (
      <button className={className} {...props}>{children}</button>
    ),
    nav: ({ children, className, ...props }) => (
      <nav className={className} {...props}>{children}</nav>
    ),
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}))
