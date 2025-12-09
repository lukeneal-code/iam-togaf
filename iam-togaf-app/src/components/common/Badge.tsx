import React from 'react';
import type { RiskLevel, ComponentStatus, ComplianceFramework } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline';
  color?: string;
  backgroundColor?: string;
  className?: string;
}

/**
 * Base Badge component for displaying status and category indicators
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  color,
  backgroundColor,
  className = '',
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: '16px',
    whiteSpace: 'nowrap',
  };

  const variantStyles: React.CSSProperties =
    variant === 'outline'
      ? {
          border: `1px solid ${color || '#6b7280'}`,
          color: color || '#6b7280',
          backgroundColor: 'transparent',
        }
      : {
          backgroundColor: backgroundColor || '#e5e7eb',
          color: color || '#374151',
        };

  return (
    <span
      className={`badge ${className}`}
      style={{ ...baseStyles, ...variantStyles }}
    >
      {children}
    </span>
  );
};

/**
 * Risk Level Badge
 */
interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

const riskConfig: Record<RiskLevel, { color: string; bg: string; label: string }> = {
  critical: { color: '#991b1b', bg: '#fee2e2', label: 'Critical' },
  high: { color: '#9a3412', bg: '#ffedd5', label: 'High' },
  medium: { color: '#854d0e', bg: '#fef9c3', label: 'Medium' },
  low: { color: '#166534', bg: '#dcfce7', label: 'Low' },
};

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level, className }) => {
  const config = riskConfig[level];
  return (
    <Badge color={config.color} backgroundColor={config.bg} className={className}>
      {config.label}
    </Badge>
  );
};

/**
 * Status Badge
 */
interface StatusBadgeProps {
  status: ComponentStatus;
  className?: string;
}

const statusConfig: Record<ComponentStatus, { color: string; bg: string; label: string }> = {
  active: { color: '#166534', bg: '#dcfce7', label: 'Active' },
  planned: { color: '#1e40af', bg: '#dbeafe', label: 'Planned' },
  deprecated: { color: '#9a3412', bg: '#ffedd5', label: 'Deprecated' },
  inactive: { color: '#374151', bg: '#f3f4f6', label: 'Inactive' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = statusConfig[status];
  return (
    <Badge color={config.color} backgroundColor={config.bg} className={className}>
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: config.color,
          marginRight: 6,
        }}
      />
      {config.label}
    </Badge>
  );
};

/**
 * Compliance Framework Badge
 */
interface ComplianceBadgeProps {
  framework: ComplianceFramework;
  status?: 'compliant' | 'partial' | 'non-compliant' | 'not-applicable';
  className?: string;
}

const complianceColors: Record<string, { color: string; bg: string }> = {
  compliant: { color: '#166534', bg: '#dcfce7' },
  partial: { color: '#854d0e', bg: '#fef9c3' },
  'non-compliant': { color: '#991b1b', bg: '#fee2e2' },
  'not-applicable': { color: '#374151', bg: '#f3f4f6' },
};

export const ComplianceBadge: React.FC<ComplianceBadgeProps> = ({
  framework,
  status = 'compliant',
  className,
}) => {
  const colors = complianceColors[status];
  return (
    <Badge color={colors.color} backgroundColor={colors.bg} className={className}>
      {framework}
    </Badge>
  );
};

/**
 * Layer Badge
 */
interface LayerBadgeProps {
  layer: string;
  color: string;
  backgroundColor: string;
  className?: string;
}

export const LayerBadge: React.FC<LayerBadgeProps> = ({
  layer,
  color,
  backgroundColor,
  className,
}) => {
  return (
    <Badge color={color} backgroundColor={backgroundColor} className={className}>
      {layer.charAt(0).toUpperCase() + layer.slice(1)}
    </Badge>
  );
};

/**
 * Security Domain Badge
 */
interface DomainBadgeProps {
  domain: string;
  className?: string;
}

const domainColors: Record<string, { color: string; bg: string }> = {
  identity: { color: '#1e40af', bg: '#dbeafe' },
  authentication: { color: '#991b1b', bg: '#fee2e2' },
  authorization: { color: '#166534', bg: '#dcfce7' },
  governance: { color: '#6b21a8', bg: '#f3e8ff' },
  monitoring: { color: '#9a3412', bg: '#ffedd5' },
  infrastructure: { color: '#374151', bg: '#f3f4f6' },
};

export const DomainBadge: React.FC<DomainBadgeProps> = ({ domain, className }) => {
  const colors = domainColors[domain] || { color: '#374151', bg: '#f3f4f6' };
  return (
    <Badge color={colors.color} backgroundColor={colors.bg} className={className}>
      {domain.charAt(0).toUpperCase() + domain.slice(1)}
    </Badge>
  );
};

export default Badge;
