'use client'

import { useState, useEffect, useCallback } from 'react';

export interface AccessibilityPreferences {
  highContrast: boolean;
  reducedMotion: boolean;
  fontSize: 'normal' | 'large' | 'x-large';
}

const STORAGE_KEY = 'accessibility-preferences';

const defaultPreferences: AccessibilityPreferences = {
  highContrast: false,
  reducedMotion: false,
  fontSize: 'normal',
};

/**
 * Hook to manage accessibility preferences
 * Provides high contrast mode, reduced motion, and font size controls
 */
export function useAccessibility() {
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(defaultPreferences);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load preferences from localStorage and system preferences
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Load saved preferences
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPreferences(parsed);
      } catch (error) {
        console.error('Failed to parse accessibility preferences:', error);
      }
    } else {
      // Check system preferences
      const systemReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const systemHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
      
      if (systemReducedMotion || systemHighContrast) {
        const systemPreferences = {
          ...defaultPreferences,
          reducedMotion: systemReducedMotion,
          highContrast: systemHighContrast,
        };
        setPreferences(systemPreferences);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(systemPreferences));
      }
    }

    setIsLoaded(true);
  }, []);

  // Apply preferences to document
  useEffect(() => {
    if (!isLoaded || typeof window === 'undefined') return;

    const root = document.documentElement;

    // Apply high contrast mode
    if (preferences.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Apply reduced motion
    if (preferences.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    // Apply font size
    root.classList.remove('font-size-normal', 'font-size-large', 'font-size-x-large');
    root.classList.add(`font-size-${preferences.fontSize}`);

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences, isLoaded]);

  // Listen for system preference changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setPreferences(prev => ({ ...prev, reducedMotion: e.matches }));
    };

    const handleHighContrastChange = (e: MediaQueryListEvent) => {
      setPreferences(prev => ({ ...prev, highContrast: e.matches }));
    };

    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    highContrastQuery.addEventListener('change', handleHighContrastChange);

    return () => {
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      highContrastQuery.removeEventListener('change', handleHighContrastChange);
    };
  }, []);

  const toggleHighContrast = useCallback(() => {
    setPreferences(prev => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setPreferences(prev => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  }, []);

  const setFontSize = useCallback((size: AccessibilityPreferences['fontSize']) => {
    setPreferences(prev => ({ ...prev, fontSize: size }));
  }, []);

  const resetPreferences = useCallback(() => {
    setPreferences(defaultPreferences);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    preferences,
    isLoaded,
    toggleHighContrast,
    toggleReducedMotion,
    setFontSize,
    resetPreferences,
  };
}
