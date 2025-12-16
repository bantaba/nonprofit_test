import React from 'react';
import { cn } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface TypographyProps extends BaseComponentProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
  weight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  color?: 'primary' | 'secondary' | 'muted' | 'accent' | 'destructive';
  align?: 'left' | 'center' | 'right' | 'justify';
  as?: keyof JSX.IntrinsicElements;
  responsive?: {
    sm?: Partial<Pick<TypographyProps, 'size' | 'align'>>;
    md?: Partial<Pick<TypographyProps, 'size' | 'align'>>;
    lg?: Partial<Pick<TypographyProps, 'size' | 'align'>>;
    xl?: Partial<Pick<TypographyProps, 'size' | 'align'>>;
  };
}

const variantStyles = {
  h1: 'text-4xl font-bold tracking-tight lg:text-5xl',
  h2: 'text-3xl font-bold tracking-tight lg:text-4xl',
  h3: 'text-2xl font-semibold tracking-tight lg:text-3xl',
  h4: 'text-xl font-semibold tracking-tight lg:text-2xl',
  h5: 'text-lg font-semibold tracking-tight',
  h6: 'text-base font-semibold tracking-tight',
  body: 'text-base leading-relaxed',
  caption: 'text-sm text-gray-600',
  overline: 'text-xs font-medium uppercase tracking-wider text-gray-500'
};

const colorStyles = {
  primary: 'text-gray-900',
  secondary: 'text-gray-600',
  muted: 'text-gray-500',
  accent: 'text-primary-600',
  destructive: 'text-red-600'
};

/**
 * Typography component with responsive sizing and consistent styling
 */
const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ 
    className,
    variant = 'body',
    size,
    weight,
    color = 'primary',
    align = 'left',
    as,
    responsive,
    children,
    ...props 
  }, ref) => {
    // Determine the HTML element to render
    const Component = (as || (variant.startsWith('h') ? variant : 'p')) as any;

    const typographyStyles = cn(
      // Base variant styles
      variantStyles[variant],
      // Size override
      size && `text-${size}`,
      // Weight
      weight && `font-${weight}`,
      // Color
      colorStyles[color],
      // Alignment
      align === 'left' && 'text-left',
      align === 'center' && 'text-center',
      align === 'right' && 'text-right',
      align === 'justify' && 'text-justify',
      // Responsive classes
      responsive?.sm?.size && `sm:text-${responsive.sm.size}`,
      responsive?.sm?.align && `sm:text-${responsive.sm.align}`,
      responsive?.md?.size && `md:text-${responsive.md.size}`,
      responsive?.md?.align && `md:text-${responsive.md.align}`,
      responsive?.lg?.size && `lg:text-${responsive.lg.size}`,
      responsive?.lg?.align && `lg:text-${responsive.lg.align}`,
      responsive?.xl?.size && `xl:text-${responsive.xl.size}`,
      responsive?.xl?.align && `xl:text-${responsive.xl.align}`,
      className
    );

    return (
      <Component ref={ref} className={typographyStyles} {...props}>
        {children}
      </Component>
    );
  }
);

Typography.displayName = 'Typography';

export default Typography;