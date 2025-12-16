// Core component prop interfaces
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Navigation interfaces
export interface NavigationItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

// Program interfaces
export interface Program {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  category?: string;
}

// Testimonial interfaces
export interface TestimonialAuthor {
  name: string;
  handle: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  body: string;
  author: TestimonialAuthor;
  rating?: number;
  program?: string;
}

// Contact interfaces
export interface ContactInfo {
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  message: string;
  program?: string;
}

// Animation interfaces
export interface MotionProps {
  initial?: object;
  animate?: object;
  whileInView?: object;
  transition?: object;
  viewport?: object;
  delay?: number;
}

// Button interfaces
export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

// Card interfaces
export interface CardProps extends BaseComponentProps {
  title?: string;
  description?: string;
  image?: string;
  href?: string;
  variant?: 'default' | 'elevated' | 'outlined';
}

// Stats interfaces
export interface StatItem {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
}

// Layout interfaces
export interface LayoutProps extends BaseComponentProps {
  title?: string;
  description?: string;
}