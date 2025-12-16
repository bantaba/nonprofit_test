import React from 'react';
import { cn } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface GridProps extends BaseComponentProps {
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    '2xl'?: number;
  };
  gap?: number | string;
  rows?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    '2xl'?: number;
  };
}

/**
 * Responsive Grid component with customizable columns and gaps
 */
const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, cols, gap = 6, rows, children, ...props }, ref) => {
    const gridStyles = cn(
      'grid',
      // Column classes
      cols?.default && `grid-cols-${cols.default}`,
      cols?.sm && `sm:grid-cols-${cols.sm}`,
      cols?.md && `md:grid-cols-${cols.md}`,
      cols?.lg && `lg:grid-cols-${cols.lg}`,
      cols?.xl && `xl:grid-cols-${cols.xl}`,
      cols?.['2xl'] && `2xl:grid-cols-${cols['2xl']}`,
      // Row classes
      rows?.default && `grid-rows-${rows.default}`,
      rows?.sm && `sm:grid-rows-${rows.sm}`,
      rows?.md && `md:grid-rows-${rows.md}`,
      rows?.lg && `lg:grid-rows-${rows.lg}`,
      rows?.xl && `xl:grid-rows-${rows.xl}`,
      rows?.['2xl'] && `2xl:grid-rows-${rows['2xl']}`,
      // Gap classes
      typeof gap === 'number' ? `gap-${gap}` : gap,
      className
    );

    return (
      <div ref={ref} className={gridStyles} {...props}>
        {children}
      </div>
    );
  }
);

Grid.displayName = 'Grid';

export default Grid;