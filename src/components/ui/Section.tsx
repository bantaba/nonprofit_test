import React from 'react';
import { cn, spacing } from '@/lib/utils';
import { BaseComponentProps } from '@/types';
import Container from './Container';

interface SectionProps extends BaseComponentProps {
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'white' | 'gray' | 'primary' | 'transparent';
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

/**
 * Reusable Section component for consistent page sections
 */
const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ 
    className, 
    spacing: spacingSize = 'lg', 
    background = 'transparent',
    containerSize = 'lg',
    children, 
    ...props 
  }, ref) => {
    const sectionStyles = cn(
      {
        'py-8 sm:py-12': spacingSize === 'sm',
        'py-12 sm:py-16': spacingSize === 'md',
        'py-16 sm:py-24 lg:py-32': spacingSize === 'lg',
        'py-24 sm:py-32 lg:py-40': spacingSize === 'xl'
      },
      {
        'bg-white': background === 'white',
        'bg-gray-50': background === 'gray',
        'bg-primary-600': background === 'primary'
      },
      className
    );

    return (
      <section ref={ref} className={sectionStyles} {...props}>
        <Container size={containerSize}>
          {children}
        </Container>
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;