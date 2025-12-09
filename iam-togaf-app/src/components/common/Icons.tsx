import React from 'react';
import type { SecurityDomain, TOGAFLayer, RiskLevel } from '../../types';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Identity Icon - User/profile symbol
 */
export const IdentityIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="2" />
    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Authentication Icon - Lock/key symbol
 */
export const AuthenticationIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="16" r="1.5" fill={color} />
  </svg>
);

/**
 * Authorization Icon - Shield with checkmark
 */
export const AuthorizationIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3L4 7v5c0 5.25 3.5 9.74 8 11 4.5-1.26 8-5.75 8-11V7l-8-4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Governance Icon - Balance scales
 */
export const GovernanceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3v18M3 8l4 8h2l4-8M11 8l4 8h2l4-8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7" cy="16" r="2" stroke={color} strokeWidth="2" />
    <circle cx="17" cy="16" r="2" stroke={color} strokeWidth="2" />
  </svg>
);

/**
 * Monitoring Icon - Eye/radar symbol
 */
export const MonitoringIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
  </svg>
);

/**
 * Infrastructure Icon - Server/cloud
 */
export const InfrastructureIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="4" width="18" height="6" rx="1" stroke={color} strokeWidth="2" />
    <rect x="3" y="14" width="18" height="6" rx="1" stroke={color} strokeWidth="2" />
    <circle cx="7" cy="7" r="1" fill={color} />
    <circle cx="7" cy="17" r="1" fill={color} />
    <line x1="11" y1="7" x2="17" y2="7" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <line x1="11" y1="17" x2="17" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Business Layer Icon - Building/organization
 */
export const BusinessIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="9" width="2" height="2" fill={color} />
    <rect x="13" y="9" width="2" height="2" fill={color} />
  </svg>
);

/**
 * Application Layer Icon - Stacked windows
 */
export const ApplicationIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="3" width="18" height="14" rx="2" stroke={color} strokeWidth="2" />
    <line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth="2" />
    <circle cx="6" cy="6" r="1" fill={color} />
    <circle cx="9" cy="6" r="1" fill={color} />
    <rect x="6" y="12" width="4" height="2" fill={color} />
    <rect x="12" y="12" width="6" height="2" fill={color} />
  </svg>
);

/**
 * Data Layer Icon - Database cylinder
 */
export const DataIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <ellipse cx="12" cy="6" rx="8" ry="3" stroke={color} strokeWidth="2" />
    <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke={color} strokeWidth="2" />
    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke={color} strokeWidth="2" />
  </svg>
);

/**
 * Technology Layer Icon - Gear/cog
 */
export const TechnologyIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
    <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Close Icon - X symbol
 */
export const CloseIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Filter Icon - Funnel
 */
export const FilterIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3 4h18l-7 8v7l-4 2V12L3 4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Search Icon - Magnifying glass
 */
export const SearchIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2" />
    <path d="M21 21l-4.35-4.35" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Relationship Arrow Icon
 */
export const ArrowIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M5 12h14M12 5l7 7-7 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Compliance Icon - Certificate/checkmark
 */
export const ComplianceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth="2" />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 3v2M12 19v2" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Diagram Icon - Connected nodes
 */
export const DiagramIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="3" width="6" height="6" rx="1" stroke={color} strokeWidth="2" />
    <rect x="15" y="3" width="6" height="6" rx="1" stroke={color} strokeWidth="2" />
    <rect x="9" y="15" width="6" height="6" rx="1" stroke={color} strokeWidth="2" />
    <path d="M6 9v3l6 3M18 9v3l-6 3" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * List Icon - Three horizontal lines
 */
export const ListIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Matrix Icon - Grid
 */
export const MatrixIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="3" width="7" height="7" stroke={color} strokeWidth="2" />
    <rect x="14" y="3" width="7" height="7" stroke={color} strokeWidth="2" />
    <rect x="3" y="14" width="7" height="7" stroke={color} strokeWidth="2" />
    <rect x="14" y="14" width="7" height="7" stroke={color} strokeWidth="2" />
  </svg>
);

/**
 * Warning Icon - Triangle with exclamation
 */
export const WarningIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L2 20h20L12 2z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 9v4M12 17h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Info Icon - Circle with i
 */
export const InfoIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
    <path d="M12 16v-4M12 8h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Eye Icon - Visibility
 */
export const EyeIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
  </svg>
);

/**
 * Eye Off Icon - Hidden
 */
export const EyeOffIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M1 1l22 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Link Icon - Connected chain
 */
export const LinkIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Helper function to get icon by security domain
 */
export const getSecurityDomainIcon = (domain: SecurityDomain): React.FC<IconProps> => {
  const icons: Record<SecurityDomain, React.FC<IconProps>> = {
    identity: IdentityIcon,
    authentication: AuthenticationIcon,
    authorization: AuthorizationIcon,
    governance: GovernanceIcon,
    monitoring: MonitoringIcon,
    infrastructure: InfrastructureIcon,
  };
  return icons[domain];
};

/**
 * Helper function to get icon by TOGAF layer
 */
export const getLayerIcon = (layer: TOGAFLayer): React.FC<IconProps> => {
  const icons: Record<TOGAFLayer, React.FC<IconProps>> = {
    business: BusinessIcon,
    application: ApplicationIcon,
    data: DataIcon,
    technology: TechnologyIcon,
  };
  return icons[layer];
};

/**
 * Risk level colors
 */
export const riskLevelColors: Record<RiskLevel, string> = {
  critical: '#dc2626',
  high: '#ea580c',
  medium: '#ca8a04',
  low: '#16a34a',
};

/**
 * Security domain colors
 */
export const securityDomainColors: Record<SecurityDomain, string> = {
  identity: '#3b82f6',
  authentication: '#ef4444',
  authorization: '#22c55e',
  governance: '#a855f7',
  monitoring: '#f59e0b',
  infrastructure: '#6b7280',
};
