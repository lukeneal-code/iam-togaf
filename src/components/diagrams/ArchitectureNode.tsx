import React, { useMemo } from 'react';
import type { IAMComponent } from '../../types';
import { getSecurityDomainIcon, riskLevelColors } from '../common/Icons';

interface ArchitectureNodeProps {
  component: IAMComponent;
  isSelected: boolean;
  isHovered: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  layerColor: string;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

/**
 * SVG node component representing an IAM architecture component
 * Renders an interactive box with icon, name, and visual indicators
 */
const ArchitectureNode: React.FC<ArchitectureNodeProps> = ({
  component,
  isSelected,
  isHovered,
  isHighlighted,
  isDimmed,
  layerColor,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const { position, dimensions, name, securityDomain, riskLevel, status } = component;
  const { x, y } = position;
  const { width, height } = dimensions;

  // Get the appropriate icon for this component's security domain
  const IconComponent = getSecurityDomainIcon(securityDomain);

  // Calculate visual styles based on state - Frutiger Aero glossy style
  const opacity = isDimmed ? 0.4 : 1;
  const strokeWidth = isSelected ? 2 : isHovered || isHighlighted ? 1.5 : 1;
  const strokeColor = isSelected
    ? '#0078d4'
    : isHovered || isHighlighted
    ? layerColor
    : 'rgba(0, 120, 212, 0.3)';

  // Glossy shadow effect for selected/hovered states
  const shadowFilter = isSelected || isHovered
    ? 'drop-shadow(0 4px 12px rgba(0, 120, 212, 0.25))'
    : 'drop-shadow(0 2px 4px rgba(0, 120, 212, 0.1))';

  // Risk indicator color
  const riskColor = riskLevel ? riskLevelColors[riskLevel] : '#94a3b8';

  // Status-based opacity for deprecated/inactive components
  const statusOpacity = status === 'deprecated' ? 0.6 : status === 'inactive' ? 0.4 : 1;

  // Truncate name if too long
  const displayName = useMemo(() => {
    const maxLength = Math.floor(width / 8);
    if (name.length > maxLength) {
      return name.substring(0, maxLength - 3) + '...';
    }
    return name;
  }, [name, width]);

  return (
    <g
      className="architecture-node"
      style={{
        cursor: 'pointer',
        opacity: opacity * statusOpacity,
        filter: shadowFilter,
        transition: 'all 0.2s ease-in-out',
      }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Glossy Aero background with gradient */}
      <defs>
        <linearGradient id={`aero-bg-${component.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f0f9ff" />
          <stop offset="100%" stopColor="#e0f3ff" />
        </linearGradient>
        <linearGradient id={`aero-shine-${component.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={12}
        ry={12}
        fill={`url(#aero-bg-${component.id})`}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        style={{ transition: 'all 0.2s ease-in-out' }}
      />
      {/* Glass shine overlay */}
      <rect
        x={x + 2}
        y={y + 2}
        width={width - 4}
        height={(height - 4) / 2}
        rx={10}
        ry={10}
        fill={`url(#aero-shine-${component.id})`}
        style={{ pointerEvents: 'none' }}
      />

      {/* Layer indicator bar at top - glossy colored band */}
      <defs>
        <linearGradient id={`layer-bar-${component.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={layerColor} stopOpacity="1" />
          <stop offset="50%" stopColor={layerColor} stopOpacity="0.8" />
          <stop offset="100%" stopColor={layerColor} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect
        x={x}
        y={y}
        width={width}
        height={8}
        rx={12}
        ry={12}
        fill={`url(#layer-bar-${component.id})`}
        clipPath={`inset(0 0 4px 0 round 12px)`}
      />
      <rect
        x={x}
        y={y + 4}
        width={width}
        height={4}
        fill={`url(#layer-bar-${component.id})`}
      />

      {/* Risk level indicator (small circle in top-right) */}
      {riskLevel && (
        <circle
          cx={x + width - 12}
          cy={y + 16}
          r={5}
          fill={riskColor}
          stroke="white"
          strokeWidth={1}
        />
      )}

      {/* Icon container */}
      <foreignObject
        x={x + 12}
        y={y + 18}
        width={24}
        height={24}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconComponent size={20} color={layerColor} />
        </div>
      </foreignObject>

      {/* Component name - Aero style */}
      <text
        x={x + 42}
        y={y + 35}
        fontSize={12}
        fontWeight={600}
        fill="#1a3a5c"
        style={{
          fontFamily: "'Segoe UI', Tahoma, sans-serif",
          userSelect: 'none',
        }}
      >
        {displayName}
      </text>

      {/* Security domain label */}
      <text
        x={x + 12}
        y={y + height - 12}
        fontSize={10}
        fill="#4a6785"
        style={{
          fontFamily: "'Segoe UI', Tahoma, sans-serif",
          userSelect: 'none',
          textTransform: 'capitalize',
        }}
      >
        {securityDomain}
      </text>

      {/* Status indicator for non-active components - Aero glossy pill */}
      {status !== 'active' && (
        <rect
          x={x + width - 60}
          y={y + height - 22}
          width={50}
          height={16}
          rx={8}
          fill={status === 'planned' ? '#cce5ff' : status === 'deprecated' ? '#ffe4b8' : '#e8f4fc'}
          stroke={status === 'planned' ? '#0078d4' : status === 'deprecated' ? '#ff8c00' : '#7a9bb8'}
          strokeWidth={0.5}
        />
      )}
      {status !== 'active' && (
        <text
          x={x + width - 35}
          y={y + height - 10}
          fontSize={9}
          fill={status === 'planned' ? '#0078d4' : status === 'deprecated' ? '#ff8c00' : '#4a6785'}
          textAnchor="middle"
          style={{
            fontFamily: "'Segoe UI', Tahoma, sans-serif",
            userSelect: 'none',
            textTransform: 'capitalize',
          }}
        >
          {status}
        </text>
      )}

      {/* Selection/hover highlight effect - Aero glow */}
      {(isSelected || isHovered) && (
        <rect
          x={x - 3}
          y={y - 3}
          width={width + 6}
          height={height + 6}
          rx={14}
          ry={14}
          fill="none"
          stroke={isSelected ? '#0078d4' : layerColor}
          strokeWidth={2}
          strokeDasharray={isSelected ? 'none' : '6 3'}
          opacity={0.6}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </g>
  );
};

export default ArchitectureNode;
