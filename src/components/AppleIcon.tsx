import React from 'react';
import {
  Search,
  Sparkles,
  Megaphone,
  BarChart3,
  FileCode2,
  Globe,
  Layers,
  Zap,
  Share2,
  Mail,
  Phone,
  FileText,
  TrendingUp,
  Award,
  Cpu,
} from 'lucide-react';

export type AppleIconName =
  | 'search'
  | 'sparkles'
  | 'megaphone'
  | 'barChart'
  | 'code'
  | 'globe'
  | 'layers'
  | 'zap'
  | 'share'
  | 'mail'
  | 'linkedin'
  | 'phone'
  | 'resume'
  | 'trending'
  | 'award'
  | 'cpu';

interface AppleIconProps {
  name: AppleIconName;
  gradient?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

const LinkedinGlyph: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ICON_MAP: Record<AppleIconName, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  search: Search,
  sparkles: Sparkles,
  megaphone: Megaphone,
  barChart: BarChart3,
  code: FileCode2,
  globe: Globe,
  layers: Layers,
  zap: Zap,
  share: Share2,
  mail: Mail,
  linkedin: LinkedinGlyph,
  phone: Phone,
  resume: FileText,
  trending: TrendingUp,
  award: Award,
  cpu: Cpu,
};

const SIZE_CLASSES = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
};

const GLYPH_SIZES = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export const AppleIcon: React.FC<AppleIconProps> = ({
  name,
  gradient = 'from-blue-500 to-indigo-600',
  size = 'md',
  className = '',
  label,
}) => {
  const IconComponent = ICON_MAP[name];

  return (
    <div
      className={`apple-squircle bg-gradient-to-br ${gradient} ${SIZE_CLASSES[size]} flex items-center justify-center text-white shrink-0 select-none ${className}`}
      title={label}
      aria-label={label}
    >
      {/* Subtle Apple glass top highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-[24%] bg-gradient-to-b from-white/30 via-transparent to-black/15" />
      <IconComponent className={`${GLYPH_SIZES[size]} relative z-10 drop-shadow-sm`} strokeWidth={2} />
    </div>
  );
};
