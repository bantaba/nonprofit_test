import React from 'react';
import { cn, spacing } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface ContainerProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: boolean;
}

/**
 * Reusable Container component for consistent page layouts
 */
const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'lg', padding = true, children, ...props }, ref) => {
    const containerStyles = cn(
      'mx-auto',
      {
        'max-w-3xl': size === 'sm',
        'max-w-4xl': size === 'md', 
        'max-w-7xl': size === 'lg',
        'max-w-none': size === 'xl' || size === 'full'
      },
      padding && 'px-6 lg:px-8',
      className
    );

    return (
      <div ref={ref} className={containerStyles} {...props}>
        {children}
      </div>
    );
  }
);

Container.displayName = 'Container';

export default Container;