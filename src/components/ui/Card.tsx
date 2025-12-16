import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn, transitionStyles } from '@/lib/utils';
import { CardProps } from '@/types';

/**
 * Reusable Card component for consistent content presentation
 */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, title, description, image, href, variant = 'default', children, ...props }, ref) => {
    const baseStyles = cn(
      'rounded-lg overflow-hidden',
      transitionStyles(['transform', 'shadow']),
      {
        'bg-white shadow-sm hover:shadow-md': variant === 'default',
        'bg-white shadow-lg hover:shadow-xl': variant === 'elevated',
        'bg-white border border-gray-200 hover:border-gray-300': variant === 'outlined'
      },
      className
    );

    const cardContent = (
      <motion.div
        ref={ref}
        className={baseStyles}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {image && (
          <div className="aspect-w-16 aspect-h-9 overflow-hidden">
            <img
              src={image}
              alt={title || ''}
              className="h-48 w-full object-cover"
            />
          </div>
        )}
        <div className="p-6">
          {title && (
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-gray-600 mb-4">
              {description}
            </p>
          )}
          {children}
        </div>
      </motion.div>
    );

    if (href) {
      return (
        <Link href={href} className="block">
          {cardContent}
        </Link>
      );
    }

    return cardContent;
  }
);

Card.displayName = 'Card';

export default Card;