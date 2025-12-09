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
      {/* Background rectangle */}
      <rect
        x={20}
        y={yPosition}
        width={width - 40}
        height={height}
        rx={12}
        ry={12}
        fill={backgroundColor}
        opacity={0.5}
        stroke={color}
        strokeWidth={1}
        strokeOpacity={0.3}
      />

      {/* Layer header bar */}
      <rect
        x={20}
        y={yPosition}
        width={width - 40}
        height={40}
        rx={12}
        ry={12}
        fill={color}
        opacity={0.15}
      />
      <rect
        x={20}
        y={yPosition + 28}
        width={width - 40}
        height={12}
        fill={color}
        opacity={0.15}
      />

      {/* Layer icon */}
      <foreignObject
        x={35}
        y={yPosition + 8}
        width={24}
        height={24}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconComponent size={20} color={color} />
        </div>
      </foreignObject>

      {/* Layer name */}
      <text
        x={65}
        y={yPosition + 25}
        fontSize={14}
        fontWeight={600}
        fill={color}
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          userSelect: 'none',
        }}
      >
        {name}
      </text>

      {/* Subtle pattern overlay for visual distinction */}
      <defs>
        <pattern
          id={`pattern-${id}`}
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="1" fill={color} opacity="0.05" />
        </pattern>
      </defs>
      <rect
        x={20}
        y={yPosition + 40}
        width={width - 40}
        height={height - 40}
        fill={`url(#pattern-${id})`}
        rx={0}
        ry={0}
        clipPath={`inset(0 round 0 0 12px 12px)`}
      />
    </g>
  );
};

export default LayerSection;
