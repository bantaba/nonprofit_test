import React from 'react';
import { cn } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface SpacerProps extends BaseComponentProps {
  size?: number | string;
  direction?: 'horizontal' | 'vertical';
  responsive?: {
    sm?: number | string;
    md?: number | string;
    lg?: number | string;
    xl?: number | string;
    '2xl'?: number | string;
  };
}

/**
 * Spacer component for consistent spacing between elements
 */
const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ className, size = 4, direction = 'vertical', responsive, ...props }, ref) => {
    const spacerStyles = cn(
      // Base spacing
      direction === 'vertical' && typeof size === 'number' && `h-${size}`,
      direction === 'horizontal' && typeof size === 'number' && `w-${size}`,
      direction === 'vertical' && typeof size === 'string' && size.startsWith('h-') && size,
      direction === 'horizontal' && typeof size === 'string' && size.startsWith('w-') && size,
      // Responsive spacing
      responsive?.sm && direction === 'vertical' && `sm:h-${responsive.sm}`,
      responsive?.sm && direction === 'horizontal' && `sm:w-${responsive.sm}`,
      responsive?.md && direction === 'vertical' && `md:h-${responsive.md}`,
      responsive?.md && direction === 'horizontal' && `md:w-${responsive.md}`,
      responsive?.lg && direction === 'vertical' && `lg:h-${responsive.lg}`,
      responsive?.lg && direction === 'horizontal' && `lg:w-${responsive.lg}`,
      responsive?.xl && direction === 'vertical' && `xl:h-${responsive.xl}`,
      responsive?.xl && direction === 'horizontal' && `xl:w-${responsive.xl}`,
      responsive?.['2xl'] && direction === 'vertical' && `2xl:h-${responsive['2xl']}`,
      responsive?.['2xl'] && direction === 'horizontal' && `2xl:w-${responsive['2xl']}`,
      className
    );

    return <div ref={ref} className={spacerStyles} {...props} />;
  }
);

Spacer.displayName = 'Spacer';

export default Spacer;