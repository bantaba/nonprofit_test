import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn, buttonVariants, buttonSizes, focusStyles, transitionStyles } from '@/lib/utils';
import { ButtonProps } from '@/types';

/**
 * Reusable Button component with consistent styling and behavior
 * Supports both button and link variants with proper accessibility
 */
const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md', 
    disabled = false, 
    loading = false, 
    onClick, 
    href, 
    type = 'button', 
    children,
    'aria-label': ariaLabel,
    ...props 
  }, ref) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center gap-2 rounded-md font-semibold',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      buttonVariants[variant],
      buttonSizes[size],
      transitionStyles(),
      className
    );

    const content = (
      <>
        {loading && (
          <Loader2 
            className="h-4 w-4 animate-spin" 
            aria-hidden="true"
            role="status"
          />
        )}
        {children}
      </>
    );

    if (href && !disabled) {
      return (
        <Link
          href={href}
          className={baseStyles}
          ref={ref as React.Ref<HTMLAnchorElement>}
          aria-label={ariaLabel}
          {...props}
        >
          {content}
        </Link>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={baseStyles}
        disabled={disabled || loading}
        onClick={onClick}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        transition={{ duration: 0.1 }}
        aria-label={ariaLabel}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        {...props}
      >
        {loading && <span className="sr-only">Loading...</span>}
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;