import React from 'react';

export type ToolLogoId =
  | 'gsc'
  | 'ga4'
  | 'semrush'
  | 'wordpress'
  | 'linkedin'
  | 'instagram'
  | 'meta'
  | 'canva'
  | 'aistudio'
  | 'claude'
  | 'screamingfrog';

interface ToolBadgeProps {
  id: ToolLogoId;
  label: string;
}

const LOGO_SVGS: Record<ToolLogoId, React.ReactNode> = {
  gsc: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="#4285F4" strokeWidth="2.4" />
      <path d="M15.5 15.5L20 20" stroke="#34A853" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="10.5" cy="10.5" r="2.2" fill="#FBBC05" />
    </svg>
  ),
  ga4: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <rect x="16" y="4" width="4" height="16" rx="2" fill="#F9AB00" />
      <rect x="10" y="10" width="4" height="10" rx="2" fill="#E37400" />
      <circle cx="6" cy="18" r="2.2" fill="#E37400" />
    </svg>
  ),
  semrush: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="9" fill="#FF642D" />
      <path
        d="M7.5 13.5C9 10 13.5 8.5 16.5 11.5C14.5 11.5 13 13 13 15.5C10.5 15.5 8.5 14.8 7.5 13.5Z"
        fill="white"
      />
    </svg>
  ),
  wordpress: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="#21759B" strokeWidth="2" />
      <path
        d="M6.8 9L9.6 16.5L12 10.5L14.4 16.5L17.2 9"
        stroke="#21759B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#0A66C2" />
      <path d="M8 10.5V16.5M8 7.5V7.6" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M11.5 16.5V10.5M11.5 12.2C12 11 13.5 10.5 14.8 11C15.8 11.4 16 12.5 16 13.6V16.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="#E1306C" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4" stroke="#E1306C" strokeWidth="2" />
      <circle cx="17" cy="7" r="1.2" fill="#E1306C" />
    </svg>
  ),
  meta: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M5 14.5C5 11.2 7 8.5 9.2 8.5C11.4 8.5 12.6 11.5 14.8 14.5C16.2 16.4 19 16.2 19 13.5C19 10.5 16.8 8.5 14.8 8.5C12.8 8.5 11.4 11.5 9.2 14.5C7.6 16.6 5 16.5 5 14.5Z"
        stroke="#0668E1"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),
  canva: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
      <path
        d="M14.5 9.5C13.8 8.6 12.4 8.3 11.2 9C9.7 9.8 9.2 12 10 13.8C10.7 15.3 12.5 15.8 14.2 14.8"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),
  aistudio: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M12 3L14.3 9.7L21 12L14.3 14.3L12 21L9.7 14.3L3 12L9.7 9.7L12 3Z"
        fill="#8B5CF6"
      />
    </svg>
  ),
  claude: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#D97757" />
      <path
        d="M12 6.5V17.5M6.5 12H17.5M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  screamingfrog: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="9" fill="#16A34A" />
      <circle cx="9" cy="10" r="1.6" fill="white" />
      <circle cx="15" cy="10" r="1.6" fill="white" />
      <path d="M8.5 14.5C10 16 14 16 15.5 14.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

export const ToolLogoPill: React.FC<ToolBadgeProps> = ({ id, label }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-[#121210]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#121210] shadow-xs transition-transform hover:-translate-y-0.5 dark:border-white/12 dark:bg-[#1a1a18] dark:text-[#f7f5f0]">
    {LOGO_SVGS[id]}
    <span>{label}</span>
  </span>
);
