import React from 'react';
import type { LayerConfig } from '../../types';
import { getLayerIcon } from '../common/Icons';

interface LayerSectionProps {
  config: LayerConfig;
  yPosition: number;
  width: number;
  height: number;
  isVisible: boolean;
}

/**
 * SVG component that renders a TOGAF layer section background
 * Provides visual grouping and labeling for components within each layer
 */
const LayerSection: React.FC<LayerSectionProps> = ({
  config,
  yPosition,
  width,
  height,
  isVisible,
}) => {
  const { id, name, color, backgroundColor } = config;
  const IconComponent = getLayerIcon(id);

  if (!isVisible) return null;

  return (
    <g className={`layer-section layer-${id}`}>
      {/* Aero glass background with gradient */}
      <defs>
        <linearGradient id={`layer-bg-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={backgroundColor} stopOpacity="0.7" />
          <stop offset="100%" stopColor={backgroundColor} stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`layer-header-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="50%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Background rectangle - glass panel */}
      <rect
        x={20}
        y={yPosition}
        width={width - 40}
        height={height}
        rx={16}
        ry={16}
        fill={`url(#layer-bg-${id})`}
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth={1}
      />
      {/* Inner shadow/glow */}
      <rect
        x={21}
        y={yPosition + 1}
        width={width - 42}
        height={height - 2}
        rx={15}
        ry={15}
        fill="none"
        stroke={color}
        strokeWidth={1}
        strokeOpacity={0.2}
      />

      {/* Layer header bar - glossy gradient */}
      <rect
        x={20}
        y={yPosition}
        width={width - 40}
        height={44}
        rx={16}
        ry={16}
        fill={`url(#layer-header-${id})`}
        clipPath={`inset(0 0 20px 0 round 16px)`}
      />
      <rect
        x={20}
        y={yPosition + 30}
        width={width - 40}
        height={14}
        fill={`url(#layer-header-${id})`}
      />
      {/* Header shine line */}
      <line
        x1={30}
        y1={yPosition + 44}
        x2={width - 50}
        y2={yPosition + 44}
        stroke={color}
        strokeWidth={1}
        strokeOpacity={0.2}
      />

      {/* Layer icon */}
      <foreignObject
        x={35}
        y={yPosition + 10}
        width={24}
        height={24}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconComponent size={20} color={color} />
        </div>
      </foreignObject>

      {/* Layer name - Aero style */}
      <text
        x={65}
        y={yPosition + 28}
        fontSize={14}
        fontWeight={600}
        fill={color}
        style={{
          fontFamily: "'Segoe UI', Tahoma, sans-serif",
          userSelect: 'none',
          textShadow: '0 1px 0 rgba(255, 255, 255, 0.5)',
        }}
      >
        {name}
      </text>
    </g>
  );
};

export default LayerSection;
