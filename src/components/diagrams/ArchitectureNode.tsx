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

  // Calculate visual styles based on state
  const opacity = isDimmed ? 0.3 : 1;
  const strokeWidth = isSelected ? 3 : isHovered || isHighlighted ? 2.5 : 1.5;
  const strokeColor = isSelected
    ? '#2563eb'
    : isHovered || isHighlighted
    ? layerColor
    : '#94a3b8';

  // Shadow effect for selected/hovered states
  const shadowFilter = isSelected || isHovered ? 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.15))' : 'none';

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
      {/* Background rectangle */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={8}
        ry={8}
        fill="white"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        style={{ transition: 'all 0.2s ease-in-out' }}
      />

      {/* Layer indicator bar at top */}
      <rect
        x={x}
        y={y}
        width={width}
        height={6}
        rx={8}
        ry={8}
        fill={layerColor}
        clipPath={`inset(0 0 3px 0 round 8px)`}
      />
      <rect
        x={x}
        y={y + 3}
        width={width}
        height={3}
        fill={layerColor}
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

      {/* Component name */}
      <text
        x={x + 42}
        y={y + 35}
        fontSize={12}
        fontWeight={600}
        fill="#1f2937"
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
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
        fill="#6b7280"
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          userSelect: 'none',
          textTransform: 'capitalize',
        }}
      >
        {securityDomain}
      </text>

      {/* Status indicator for non-active components */}
      {status !== 'active' && (
        <rect
          x={x + width - 60}
          y={y + height - 22}
          width={50}
          height={16}
          rx={3}
          fill={status === 'planned' ? '#dbeafe' : status === 'deprecated' ? '#ffedd5' : '#f3f4f6'}
        />
      )}
      {status !== 'active' && (
        <text
          x={x + width - 35}
          y={y + height - 10}
          fontSize={9}
          fill={status === 'planned' ? '#1e40af' : status === 'deprecated' ? '#9a3412' : '#374151'}
          textAnchor="middle"
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            userSelect: 'none',
            textTransform: 'capitalize',
          }}
        >
          {status}
        </text>
      )}

      {/* Selection/hover highlight effect */}
      {(isSelected || isHovered) && (
        <rect
          x={x - 2}
          y={y - 2}
          width={width + 4}
          height={height + 4}
          rx={10}
          ry={10}
          fill="none"
          stroke={isSelected ? '#2563eb' : layerColor}
          strokeWidth={1}
          strokeDasharray={isSelected ? 'none' : '4 2'}
          opacity={0.5}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </g>
  );
};

export default ArchitectureNode;
