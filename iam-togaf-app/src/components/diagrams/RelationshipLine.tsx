import React, { useMemo } from 'react';
import type { Relationship, IAMComponent, RelationshipType } from '../../types';

interface RelationshipLineProps {
  relationship: Relationship;
  sourceComponent: IAMComponent;
  targetComponent: IAMComponent;
  isHighlighted: boolean;
  isDimmed: boolean;
  showLabel?: boolean;
}

/**
 * Relationship type to visual style mapping
 */
const relationshipStyles: Record<RelationshipType, { color: string; dashArray: string }> = {
  depends_on: { color: '#6366f1', dashArray: 'none' },
  provides_data_to: { color: '#10b981', dashArray: 'none' },
  authenticates_with: { color: '#ef4444', dashArray: 'none' },
  authorizes_through: { color: '#f59e0b', dashArray: 'none' },
  monitors: { color: '#8b5cf6', dashArray: '5 3' },
  integrates_with: { color: '#06b6d4', dashArray: '3 3' },
  stores_in: { color: '#64748b', dashArray: 'none' },
};

/**
 * Calculate the best connection points between two rectangular components
 */
function calculateConnectionPoints(
  source: IAMComponent,
  target: IAMComponent
): { x1: number; y1: number; x2: number; y2: number } {
  const s = source.position;
  const sd = source.dimensions;
  const t = target.position;
  const td = target.dimensions;

  // Center points
  const sourceCenterX = s.x + sd.width / 2;
  const sourceCenterY = s.y + sd.height / 2;
  const targetCenterX = t.x + td.width / 2;
  const targetCenterY = t.y + td.height / 2;

  // Direction vector
  const dx = targetCenterX - sourceCenterX;
  const dy = targetCenterY - sourceCenterY;

  let x1: number, y1: number, x2: number, y2: number;

  // Determine exit point from source
  if (Math.abs(dx) > Math.abs(dy)) {
    // Horizontal connection
    if (dx > 0) {
      x1 = s.x + sd.width;
      y1 = sourceCenterY;
      x2 = t.x;
      y2 = targetCenterY;
    } else {
      x1 = s.x;
      y1 = sourceCenterY;
      x2 = t.x + td.width;
      y2 = targetCenterY;
    }
  } else {
    // Vertical connection
    if (dy > 0) {
      x1 = sourceCenterX;
      y1 = s.y + sd.height;
      x2 = targetCenterX;
      y2 = t.y;
    } else {
      x1 = sourceCenterX;
      y1 = s.y;
      x2 = targetCenterX;
      y2 = t.y + td.height;
    }
  }

  return { x1, y1, x2, y2 };
}

/**
 * Generate a curved path between two points with optional control points
 */
function generatePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // For short distances, use straight line
  if (distance < 100) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  // Use quadratic bezier curve for smooth connection
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  if (Math.abs(dx) > Math.abs(dy)) {
    // Horizontal dominant - curve vertically
    return `M ${x1} ${y1} Q ${midX} ${y1} ${midX} ${midY} Q ${midX} ${y2} ${x2} ${y2}`;
  } else {
    // Vertical dominant - curve horizontally
    return `M ${x1} ${y1} Q ${x1} ${midY} ${midX} ${midY} Q ${x2} ${midY} ${x2} ${y2}`;
  }
}

/**
 * SVG component for rendering relationship lines between architecture nodes
 */
const RelationshipLine: React.FC<RelationshipLineProps> = ({
  relationship,
  sourceComponent,
  targetComponent,
  isHighlighted,
  isDimmed,
  showLabel = false,
}) => {
  const { type, label, bidirectional } = relationship;
  const style = relationshipStyles[type] || { color: '#94a3b8', dashArray: 'none' };

  // Calculate connection points
  const points = useMemo(
    () => calculateConnectionPoints(sourceComponent, targetComponent),
    [sourceComponent, targetComponent]
  );

  const { x1, y1, x2, y2 } = points;

  // Generate the path
  const path = useMemo(() => generatePath(x1, y1, x2, y2), [x1, y1, x2, y2]);

  // Calculate midpoint for label placement
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  // Visual properties based on state
  const opacity = isDimmed ? 0.15 : isHighlighted ? 1 : 0.6;
  const strokeWidth = isHighlighted ? 2.5 : 1.5;

  // Arrow marker ID
  const markerId = `arrow-${relationship.id}`;

  return (
    <g className="relationship-line" style={{ opacity, transition: 'opacity 0.2s ease-in-out' }}>
      {/* Define arrow marker */}
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth={isHighlighted ? 6 : 4}
          markerHeight={isHighlighted ? 6 : 4}
          orient="auto-start-reverse"
        >
          <path
            d="M 0 0 L 10 5 L 0 10 z"
            fill={style.color}
            opacity={isHighlighted ? 1 : 0.8}
          />
        </marker>
      </defs>

      {/* Connection line */}
      <path
        d={path}
        fill="none"
        stroke={style.color}
        strokeWidth={strokeWidth}
        strokeDasharray={style.dashArray}
        markerEnd={`url(#${markerId})`}
        markerStart={bidirectional ? `url(#${markerId})` : undefined}
        style={{ transition: 'stroke-width 0.2s ease-in-out' }}
      />

      {/* Hover/highlight effect - wider invisible path for easier hovering */}
      <path
        d={path}
        fill="none"
        stroke="transparent"
        strokeWidth={15}
        style={{ cursor: 'pointer' }}
      />

      {/* Label */}
      {showLabel && label && isHighlighted && (
        <g>
          <rect
            x={midX - 40}
            y={midY - 10}
            width={80}
            height={20}
            rx={4}
            fill="white"
            stroke={style.color}
            strokeWidth={1}
          />
          <text
            x={midX}
            y={midY + 4}
            textAnchor="middle"
            fontSize={10}
            fill={style.color}
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 500,
              userSelect: 'none',
            }}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

export default RelationshipLine;
