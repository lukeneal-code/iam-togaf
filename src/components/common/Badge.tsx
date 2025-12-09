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
    padding: '3px 10px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: '16px',
    whiteSpace: 'nowrap',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    boxShadow: '0 1px 3px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
  };

  const variantStyles: React.CSSProperties =
    variant === 'outline'
      ? {
          border: `1px solid ${color || '#6b7280'}`,
          color: color || '#6b7280',
          background: 'rgba(255, 255, 255, 0.5)',
        }
      : {
          background: backgroundColor || '#e5e7eb',
          color: color || '#374151',
          border: '1px solid rgba(255, 255, 255, 0.6)',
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
  critical: { color: '#e81123', bg: 'linear-gradient(180deg, #ffe6e9 0%, #ffccd2 100%)', label: 'Critical' },
  high: { color: '#ff6d00', bg: 'linear-gradient(180deg, #fff0e0 0%, #ffe4c8 100%)', label: 'High' },
  medium: { color: '#ffb300', bg: 'linear-gradient(180deg, #fff9e0 0%, #fff3c8 100%)', label: 'Medium' },
  low: { color: '#107c10', bg: 'linear-gradient(180deg, #e6f7e6 0%, #ccf0cc 100%)', label: 'Low' },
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
  active: { color: '#107c10', bg: 'linear-gradient(180deg, #e6f7e6 0%, #c8f7dc 100%)', label: 'Active' },
  planned: { color: '#0078d4', bg: 'linear-gradient(180deg, #e6f2ff 0%, #cce5ff 100%)', label: 'Planned' },
  deprecated: { color: '#ff8c00', bg: 'linear-gradient(180deg, #fff5e6 0%, #ffe4b8 100%)', label: 'Deprecated' },
  inactive: { color: '#4a6785', bg: 'linear-gradient(180deg, #f0f9ff 0%, #e8f4fc 100%)', label: 'Inactive' },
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
  compliant: { color: '#107c10', bg: 'linear-gradient(180deg, #e6f7e6 0%, #c8f7dc 100%)' },
  partial: { color: '#ffb300', bg: 'linear-gradient(180deg, #fff9e0 0%, #fff3c8 100%)' },
  'non-compliant': { color: '#e81123', bg: 'linear-gradient(180deg, #ffe6e9 0%, #ffccd2 100%)' },
  'not-applicable': { color: '#4a6785', bg: 'linear-gradient(180deg, #f0f9ff 0%, #e8f4fc 100%)' },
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
  identity: { color: '#0078d4', bg: 'linear-gradient(180deg, #e6f2ff 0%, #cce5ff 100%)' },
  authentication: { color: '#e81123', bg: 'linear-gradient(180deg, #ffe6e9 0%, #ffccd2 100%)' },
  authorization: { color: '#107c10', bg: 'linear-gradient(180deg, #e6f7e6 0%, #c8f7dc 100%)' },
  governance: { color: '#8661c5', bg: 'linear-gradient(180deg, #f3eeff 0%, #e4d9fc 100%)' },
  monitoring: { color: '#ff8c00', bg: 'linear-gradient(180deg, #fff5e6 0%, #ffe4b8 100%)' },
  infrastructure: { color: '#5c6bc0', bg: 'linear-gradient(180deg, #eef1ff 0%, #e0e4ff 100%)' },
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
