import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Animation variants for consistent motion across components
 */
export const animationVariants = {
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 }
  },
  fadeInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 }
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }
};

/**
 * Consistent button styles
 */
export const buttonVariants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-500 focus-visible:outline-primary-600',
  secondary: 'bg-gray-600 text-white hover:bg-gray-500 focus-visible:outline-gray-600',
  outline: 'border border-primary-600 text-primary-600 hover:bg-primary-50 focus-visible:outline-primary-600',
  ghost: 'text-primary-600 hover:bg-primary-50 focus-visible:outline-primary-600'
};

export const buttonSizes = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-3.5 py-2.5 text-sm',
  lg: 'px-4 py-3 text-base'
};

/**
 * Responsive breakpoint utilities
 */
export const breakpoints = {
  xs: '475px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px'
};

/**
 * Common spacing values with responsive variants
 */
export const spacing = {
  section: {
    sm: 'py-8 sm:py-12',
    md: 'py-12 sm:py-16',
    lg: 'py-16 sm:py-24 lg:py-32',
    xl: 'py-24 sm:py-32 lg:py-40'
  },
  container: {
    sm: 'mx-auto max-w-3xl px-4 sm:px-6',
    md: 'mx-auto max-w-5xl px-4 sm:px-6 lg:px-8',
    lg: 'mx-auto max-w-7xl px-6 lg:px-8',
    xl: 'mx-auto max-w-8xl px-6 lg:px-8',
    full: 'mx-auto px-4 sm:px-6 lg:px-8'
  },
  content: {
    sm: 'mx-auto max-w-xl text-center',
    md: 'mx-auto max-w-2xl text-center',
    lg: 'mx-auto max-w-3xl text-center',
    xl: 'mx-auto max-w-4xl text-center'
  }
};

/**
 * Fluid typography scale
 */
export const fluidTypography = {
  xs: 'text-xs sm:text-sm',
  sm: 'text-sm sm:text-base',
  base: 'text-base sm:text-lg',
  lg: 'text-lg sm:text-xl',
  xl: 'text-xl sm:text-2xl',
  '2xl': 'text-2xl sm:text-3xl',
  '3xl': 'text-3xl sm:text-4xl lg:text-5xl',
  '4xl': 'text-4xl sm:text-5xl lg:text-6xl',
  '5xl': 'text-5xl sm:text-6xl lg:text-7xl'
};

/**
 * Responsive grid utilities
 */
export const gridCols = {
  responsive: {
    '1-2-3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    '1-2-4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    '1-3': 'grid-cols-1 lg:grid-cols-3',
    '2-4': 'grid-cols-2 lg:grid-cols-4',
    auto: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
  }
};

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

/**
 * Generate consistent focus styles
 */
export function focusStyles(color: string = 'primary-600'): string {
  return `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-${color}`;
}

/**
 * Generate consistent transition styles
 */
export function transitionStyles(properties: string[] = ['all']): string {
  return `transition-${properties.join('-')} duration-200 ease-in-out`;
}