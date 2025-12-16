'use client'

import { useState, useEffect } from 'react';
import { breakpoints } from '@/lib/utils';

interface BreakpointState {
  xs: boolean;
  sm: boolean;
  md: boolean;
  lg: boolean;
  xl: boolean;
  '2xl': boolean;
  '3xl': boolean;
}

/**
 * Hook to detect current breakpoint and provide responsive utilities
 */
export function useResponsive() {
  const [breakpointState, setBreakpointState] = useState<BreakpointState>({
    xs: false,
    sm: false,
    md: false,
    lg: false,
    xl: false,
    '2xl': false,
    '3xl': false,
  });

  useEffect(() => {
    const updateBreakpoints = () => {
      const width = window.innerWidth;
      
      setBreakpointState({
        xs: width >= parseInt(breakpoints.xs),
        sm: width >= parseInt(breakpoints.sm),
        md: width >= parseInt(breakpoints.md),
        lg: width >= parseInt(breakpoints.lg),
        xl: width >= parseInt(breakpoints.xl),
        '2xl': width >= parseInt(breakpoints['2xl']),
        '3xl': width >= parseInt(breakpoints['3xl']),
      });
    };

    // Initial check
    updateBreakpoints();

    // Add event listener
    window.addEventListener('resize', updateBreakpoints);

    // Cleanup
    return () => window.removeEventListener('resize', updateBreakpoints);
  }, []);

  // Helper functions
  const isMobile = !breakpointState.sm;
  const isTablet = breakpointState.sm && !breakpointState.lg;
  const isDesktop = breakpointState.lg;
  const isLargeDesktop = breakpointState.xl;

  // Get current breakpoint name
  const getCurrentBreakpoint = (): keyof BreakpointState => {
    if (breakpointState['3xl']) return '3xl';
    if (breakpointState['2xl']) return '2xl';
    if (breakpointState.xl) return 'xl';
    if (breakpointState.lg) return 'lg';
    if (breakpointState.md) return 'md';
    if (breakpointState.sm) return 'sm';
    return 'xs';
  };

  // Check if current breakpoint is at least the specified one
  const isAtLeast = (breakpoint: keyof BreakpointState): boolean => {
    return breakpointState[breakpoint];
  };

  // Check if current breakpoint is at most the specified one
  const isAtMost = (breakpoint: keyof BreakpointState): boolean => {
    const breakpointOrder: (keyof BreakpointState)[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
    const currentIndex = breakpointOrder.indexOf(getCurrentBreakpoint());
    const targetIndex = breakpointOrder.indexOf(breakpoint);
    return currentIndex <= targetIndex;
  };

  return {
    ...breakpointState,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    getCurrentBreakpoint,
    isAtLeast,
    isAtMost,
  };
}

/**
 * Hook to get responsive values based on current breakpoint
 */
export function useResponsiveValue<T>(values: Partial<Record<keyof BreakpointState, T>>): T | undefined {
  const responsive = useResponsive();
  const currentBreakpoint = responsive.getCurrentBreakpoint();
  
  // Find the appropriate value for current breakpoint
  const breakpointOrder: (keyof BreakpointState)[] = ['3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'];
  const currentIndex = breakpointOrder.indexOf(currentBreakpoint);
  
  // Look for the value starting from current breakpoint and going down
  for (let i = currentIndex; i < breakpointOrder.length; i++) {
    const breakpoint = breakpointOrder[i];
    if (values[breakpoint] !== undefined) {
      return values[breakpoint];
    }
  }
  
  return undefined;
}