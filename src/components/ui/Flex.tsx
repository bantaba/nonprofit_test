import React from 'react';
import { cn } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface FlexProps extends BaseComponentProps {
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse';
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly';
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch';
  gap?: number | string;
  responsive?: {
    sm?: Partial<Pick<FlexProps, 'direction' | 'justify' | 'align'>>;
    md?: Partial<Pick<FlexProps, 'direction' | 'justify' | 'align'>>;
    lg?: Partial<Pick<FlexProps, 'direction' | 'justify' | 'align'>>;
    xl?: Partial<Pick<FlexProps, 'direction' | 'justify' | 'align'>>;
  };
}

/**
 * Responsive Flex component with customizable direction, alignment, and gap
 */
const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ 
    className, 
    direction = 'row', 
    wrap = 'nowrap', 
    justify = 'start', 
    align = 'start', 
    gap = 0,
    responsive,
    children, 
    ...props 
  }, ref) => {
    const flexStyles = cn(
      'flex',
      // Direction
      direction === 'row' && 'flex-row',
      direction === 'col' && 'flex-col',
      direction === 'row-reverse' && 'flex-row-reverse',
      direction === 'col-reverse' && 'flex-col-reverse',
      // Wrap
      wrap === 'wrap' && 'flex-wrap',
      wrap === 'nowrap' && 'flex-nowrap',
      wrap === 'wrap-reverse' && 'flex-wrap-reverse',
      // Justify
      justify === 'start' && 'justify-start',
      justify === 'end' && 'justify-end',
      justify === 'center' && 'justify-center',
      justify === 'between' && 'justify-between',
      justify === 'around' && 'justify-around',
      justify === 'evenly' && 'justify-evenly',
      // Align
      align === 'start' && 'items-start',
      align === 'end' && 'items-end',
      align === 'center' && 'items-center',
      align === 'baseline' && 'items-baseline',
      align === 'stretch' && 'items-stretch',
      // Gap
      typeof gap === 'number' && gap > 0 && `gap-${gap}`,
      typeof gap === 'string' && gap,
      // Responsive classes
      responsive?.sm?.direction && `sm:flex-${responsive.sm.direction}`,
      responsive?.sm?.justify && `sm:justify-${responsive.sm.justify}`,
      responsive?.sm?.align && `sm:items-${responsive.sm.align}`,
      responsive?.md?.direction && `md:flex-${responsive.md.direction}`,
      responsive?.md?.justify && `md:justify-${responsive.md.justify}`,
      responsive?.md?.align && `md:items-${responsive.md.align}`,
      responsive?.lg?.direction && `lg:flex-${responsive.lg.direction}`,
      responsive?.lg?.justify && `lg:justify-${responsive.lg.justify}`,
      responsive?.lg?.align && `lg:items-${responsive.lg.align}`,
      responsive?.xl?.direction && `xl:flex-${responsive.xl.direction}`,
      responsive?.xl?.justify && `xl:justify-${responsive.xl.justify}`,
      responsive?.xl?.align && `xl:items-${responsive.xl.align}`,
      className
    );

    return (
      <div ref={ref} className={flexStyles} {...props}>
        {children}
      </div>
    );
  }
);

Flex.displayName = 'Flex';

export default Flex;