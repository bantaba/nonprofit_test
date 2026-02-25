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
  role?: string;
  location?: string;
}

export interface Testimonial {
  id: string;
  body: string;
  author: TestimonialAuthor;
  rating?: number;
  program?: string;
  category?: string;
  date?: string;
  featured?: boolean;
}

export interface TestimonialSubmission {
  name: string;
  email: string;
  phone?: string;
  program: string;
  testimonial: string;
  rating: number;
  allowPublic: boolean;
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
  'aria-label'?: string;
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

// Program Outcomes interfaces
export interface ProgramMetric {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
}

export interface ProgramOutcome {
  id: string;
  title: string;
  description: string;
  program: string;
  timeframe: string;
  metrics: ProgramMetric[];
  achievements: string[];
  image?: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  fullStory: string;
  program: string;
  location: string;
  date: string;
  participants: string;
  outcomes: string[];
  image?: string;
  featured?: boolean;
}

// Impact Dashboard interfaces
export interface ImpactData {
  totalBeneficiaries: number;
  programsActive: number;
  successRate: number;
  communityPartners: number;
  yearOverYearGrowth: number;
}

export interface ProgramImpactSummary {
  programId: string;
  programName: string;
  totalParticipants: number;
  successRate: number;
  keyMetrics: ProgramMetric[];
  recentOutcomes: string[];
}

// Layout interfaces
export interface LayoutProps extends BaseComponentProps {
  title?: string;
  description?: string;
}