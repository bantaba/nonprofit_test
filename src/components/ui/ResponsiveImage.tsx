import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { BaseComponentProps } from '@/types';

interface ResponsiveImageProps extends BaseComponentProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  aspectRatio?: 'square' | '4/3' | '16/9' | '3/2' | '2/3' | string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  loading?: 'lazy' | 'eager';
}

/**
 * Responsive Image component with optimized loading and aspect ratio control
 */
const ResponsiveImage = React.forwardRef<HTMLDivElement, ResponsiveImageProps>(
  ({ 
    className,
    src,
    alt,
    width,
    height,
    fill = false,
    priority = false,
    quality = 75,
    sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    aspectRatio,
    objectFit = 'cover',
    rounded = 'none',
    loading = 'lazy',
    ...props 
  }, ref) => {
    const containerStyles = cn(
      'relative overflow-hidden',
      // Aspect ratio classes
      aspectRatio === 'square' && 'aspect-square',
      aspectRatio === '4/3' && 'aspect-4/3',
      aspectRatio === '16/9' && 'aspect-video',
      aspectRatio === '3/2' && 'aspect-3/2',
      aspectRatio === '2/3' && 'aspect-2/3',
      aspectRatio && !['square', '4/3', '16/9', '3/2', '2/3'].includes(aspectRatio) && aspectRatio,
      // Rounded corners
      rounded === 'sm' && 'rounded-sm',
      rounded === 'md' && 'rounded-md',
      rounded === 'lg' && 'rounded-lg',
      rounded === 'xl' && 'rounded-xl',
      rounded === '2xl' && 'rounded-2xl',
      rounded === 'full' && 'rounded-full',
      className
    );

    const imageStyles = cn(
      // Object fit classes
      objectFit === 'contain' && 'object-contain',
      objectFit === 'cover' && 'object-cover',
      objectFit === 'fill' && 'object-fill',
      objectFit === 'none' && 'object-none',
      objectFit === 'scale-down' && 'object-scale-down'
    );

    return (
      <div ref={ref} className={containerStyles} {...props}>
        <Image
          src={src}
          alt={alt}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          fill={fill}
          priority={priority}
          quality={quality}
          sizes={sizes}
          loading={loading}
          className={imageStyles}
        />
      </div>
    );
  }
);

ResponsiveImage.displayName = 'ResponsiveImage';

export default ResponsiveImage;