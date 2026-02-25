'use client'

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Accessibility, 
  Eye, 
  Zap, 
  Type, 
  X,
  Check
} from 'lucide-react';
import { useAccessibility } from '@/hooks/useAccessibility';
import { useKeyboardNavigation, useFocusTrap } from '@/hooks/useKeyboardNavigation';

/**
 * Accessibility menu component for managing user accessibility preferences
 * Provides controls for high contrast, reduced motion, and font size
 */
export default function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const {
    preferences,
    isLoaded,
    toggleHighContrast,
    toggleReducedMotion,
    setFontSize,
    resetPreferences,
  } = useAccessibility();

  // Trap focus within menu when open
  useFocusTrap(menuRef, isOpen);

  // Handle escape key to close menu
  useKeyboardNavigation(menuRef, {
    onEscape: () => setIsOpen(false),
    enabled: isOpen,
  });

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  if (!isLoaded) return null;

  return (
    <>
      {/* Floating accessibility button */}
      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="fixed bottom-4 right-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        aria-label="Open accessibility menu"
        aria-expanded={isOpen}
        aria-controls="accessibility-menu"
      >
        <Accessibility className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Accessibility menu panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Menu panel */}
            <motion.div
              ref={menuRef}
              id="accessibility-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby="accessibility-menu-title"
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 id="accessibility-menu-title" className="text-2xl font-bold text-gray-900">
                    Accessibility Options
                  </h2>
                  <button
                    onClick={handleClose}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Close accessibility menu"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                </div>

                {/* Options */}
                <div className="space-y-6">
                  {/* High Contrast Mode */}
                  <div className="border-b border-gray-200 pb-6">
                    <button
                      onClick={toggleHighContrast}
                      className="w-full flex items-start justify-between p-4 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      aria-pressed={preferences.highContrast}
                    >
                      <div className="flex items-start space-x-3 text-left">
                        <Eye className="w-6 h-6 text-blue-600 mt-0.5" aria-hidden="true" />
                        <div>
                          <h3 className="font-semibold text-gray-900">High Contrast Mode</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Increases contrast between text and background for better readability
                          </p>
                        </div>
                      </div>
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        preferences.highContrast ? 'bg-blue-600' : 'bg-gray-200'
                      }`}>
                        {preferences.highContrast && (
                          <Check className="w-4 h-4 text-white" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Reduced Motion */}
                  <div className="border-b border-gray-200 pb-6">
                    <button
                      onClick={toggleReducedMotion}
                      className="w-full flex items-start justify-between p-4 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      aria-pressed={preferences.reducedMotion}
                    >
                      <div className="flex items-start space-x-3 text-left">
                        <Zap className="w-6 h-6 text-blue-600 mt-0.5" aria-hidden="true" />
                        <div>
                          <h3 className="font-semibold text-gray-900">Reduced Motion</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Minimizes animations and transitions for a calmer experience
                          </p>
                        </div>
                      </div>
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        preferences.reducedMotion ? 'bg-blue-600' : 'bg-gray-200'
                      }`}>
                        {preferences.reducedMotion && (
                          <Check className="w-4 h-4 text-white" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Font Size */}
                  <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start space-x-3 mb-4">
                      <Type className="w-6 h-6 text-blue-600 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Font Size</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Adjust text size for comfortable reading
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 ml-9" role="radiogroup" aria-labelledby="font-size-label">
                      <span id="font-size-label" className="sr-only">Font size options</span>
                      {[
                        { value: 'normal' as const, label: 'Normal', description: 'Default text size' },
                        { value: 'large' as const, label: 'Large', description: '125% larger text' },
                        { value: 'x-large' as const, label: 'Extra Large', description: '150% larger text' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setFontSize(option.value)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            preferences.fontSize === option.value
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          role="radio"
                          aria-checked={preferences.fontSize === option.value}
                        >
                          <div className="text-left">
                            <div className="font-medium text-gray-900">{option.label}</div>
                            <div className="text-sm text-gray-600">{option.description}</div>
                          </div>
                          {preferences.fontSize === option.value && (
                            <Check className="w-5 h-5 text-blue-600" aria-hidden="true" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reset Button */}
                  <button
                    onClick={resetPreferences}
                    className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
                  >
                    Reset to Defaults
                  </button>
                </div>

                {/* Info */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    Your preferences are saved automatically and will persist across sessions.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
