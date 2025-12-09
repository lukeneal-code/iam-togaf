import React, { useRef, useState, useCallback, useMemo } from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import type { TOGAFLayer, IAMComponent } from '../../types';
import ArchitectureNode from './ArchitectureNode';
import RelationshipLine from './RelationshipLine';
import LayerSection from './LayerSection';

/**
 * Main architecture diagram component
 * Renders the interactive SVG visualization of IAM architecture across TOGAF layers
 */
const ArchitectureDiagram: React.FC = () => {
  const {
    state,
    selectComponent,
    hoverComponent,
    getFilteredComponents,
    getFilteredRelationships,
    getComponentById,
  } = useArchitecture();

  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pan and zoom state
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, width: 1100, height: 1050 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Get filtered data
  const filteredComponents = useMemo(() => getFilteredComponents(), [getFilteredComponents]);
  const filteredRelationships = useMemo(() => getFilteredRelationships(), [getFilteredRelationships]);

  // Group components by layer
  const componentsByLayer = useMemo(() => {
    const grouped: Record<TOGAFLayer, IAMComponent[]> = {
      business: [],
      application: [],
      data: [],
      technology: [],
    };

    filteredComponents.forEach(component => {
      grouped[component.layer].push(component);
    });

    return grouped;
  }, [filteredComponents]);

  // Calculate layer heights based on visible components
  const layerDimensions = useMemo(() => {
    const baseHeight = 200;
    const componentHeight = 100;
    const padding = 60;

    const layers: Record<TOGAFLayer, { y: number; height: number; visible: boolean }> = {
      business: { y: 0, height: 0, visible: false },
      application: { y: 0, height: 0, visible: false },
      data: { y: 0, height: 0, visible: false },
      technology: { y: 0, height: 0, visible: false },
    };

    let currentY = 20;

    (['business', 'application', 'data', 'technology'] as TOGAFLayer[]).forEach(layer => {
      const layerConfig = state.layerConfigs.find(l => l.id === layer);
      const isVisible = layerConfig?.visible ?? true;
      const components = componentsByLayer[layer];

      if (isVisible && components.length > 0) {
        // Calculate rows needed based on components
        const rows = Math.ceil(components.length / 4);
        const height = Math.max(baseHeight, rows * componentHeight + padding);

        layers[layer] = {
          y: currentY,
          height,
          visible: true,
        };

        currentY += height + 20;
      }
    });

    return layers;
  }, [componentsByLayer, state.layerConfigs]);

  // Handle component click
  const handleComponentClick = useCallback((id: string) => {
    selectComponent(state.selectedComponentId === id ? null : id);
  }, [selectComponent, state.selectedComponentId]);

  // Handle mouse events for panning
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0 && e.target === svgRef.current) {
      setIsPanning(true);
      setPanStart({ x: e.clientX, y: e.clientY });
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      const dx = e.clientX - panStart.x;
      const dy = e.clientY - panStart.y;

      const scale = viewBox.width / (containerRef.current?.clientWidth || viewBox.width);

      setViewBox(prev => ({
        ...prev,
        x: prev.x - dx * scale,
        y: prev.y - dy * scale,
      }));

      setPanStart({ x: e.clientX, y: e.clientY });
    }
  }, [isPanning, panStart, viewBox.width]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  // Handle wheel for zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();

    const zoomFactor = e.deltaY > 0 ? 1.1 : 0.9;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate mouse position in SVG coordinates
    const mouseX = ((e.clientX - rect.left) / rect.width) * viewBox.width + viewBox.x;
    const mouseY = ((e.clientY - rect.top) / rect.height) * viewBox.height + viewBox.y;

    const newWidth = Math.max(500, Math.min(2500, viewBox.width * zoomFactor));
    const newHeight = Math.max(500, Math.min(2500, viewBox.height * zoomFactor));

    // Adjust position to zoom toward mouse
    const newX = mouseX - (mouseX - viewBox.x) * (newWidth / viewBox.width);
    const newY = mouseY - (mouseY - viewBox.y) * (newHeight / viewBox.height);

    setViewBox({
      x: newX,
      y: newY,
      width: newWidth,
      height: newHeight,
    });
  }, [viewBox]);

  // Reset view
  const resetView = useCallback(() => {
    setViewBox({ x: 0, y: 0, width: 1100, height: 1050 });
  }, []);

  // Get layer color
  const getLayerColor = useCallback((layer: TOGAFLayer) => {
    const config = state.layerConfigs.find(l => l.id === layer);
    return config?.color || '#6b7280';
  }, [state.layerConfigs]);

  // Check if a component should be dimmed
  const isComponentDimmed = useCallback((componentId: string) => {
    if (!state.selectedComponentId) return false;
    if (componentId === state.selectedComponentId) return false;

    // Check if this component is connected to the selected one
    const isConnected = filteredRelationships.some(
      rel =>
        (rel.sourceId === state.selectedComponentId && rel.targetId === componentId) ||
        (rel.targetId === state.selectedComponentId && rel.sourceId === componentId)
    );

    return !isConnected;
  }, [state.selectedComponentId, filteredRelationships]);

  return (
    <div
      ref={containerRef}
      className="architecture-diagram-container"
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(224,243,255,0.9) 100%)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.9)',
        boxShadow: '0 8px 32px rgba(0, 120, 212, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        position: 'relative',
      }}
    >
      {/* Zoom controls */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          zIndex: 10,
        }}
      >
        <button
          onClick={() => setViewBox(prev => ({
            ...prev,
            width: Math.max(500, prev.width * 0.9),
            height: Math.max(500, prev.height * 0.9),
          }))}
          style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 50%, #cce5ff 100%)',
            border: '1px solid rgba(0, 120, 212, 0.3)',
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: 18,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0078d4',
            boxShadow: '0 2px 4px rgba(0, 120, 212, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          }}
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => setViewBox(prev => ({
            ...prev,
            width: Math.min(2500, prev.width * 1.1),
            height: Math.min(2500, prev.height * 1.1),
          }))}
          style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 50%, #cce5ff 100%)',
            border: '1px solid rgba(0, 120, 212, 0.3)',
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: 18,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0078d4',
            boxShadow: '0 2px 4px rgba(0, 120, 212, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          }}
          aria-label="Zoom out"
        >
          -
        </button>
        <button
          onClick={resetView}
          style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 50%, #cce5ff 100%)',
            border: '1px solid rgba(0, 120, 212, 0.3)',
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0078d4',
            boxShadow: '0 2px 4px rgba(0, 120, 212, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          }}
          aria-label="Reset view"
          title="Reset view"
        >
          ⟲
        </button>
      </div>

      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{
          cursor: isPanning ? 'grabbing' : 'grab',
          userSelect: 'none',
        }}
      >
        {/* Layer backgrounds */}
        {state.layerConfigs.map(layerConfig => {
          const dims = layerDimensions[layerConfig.id];
          if (!dims.visible) return null;

          return (
            <LayerSection
              key={layerConfig.id}
              config={layerConfig}
              yPosition={dims.y}
              width={viewBox.width > 1100 ? 1060 : 1060}
              height={dims.height}
              isVisible={dims.visible}
            />
          );
        })}

        {/* Relationship lines (rendered below nodes) */}
        {state.showRelationships && (
          <g className="relationships">
            {filteredRelationships.map(relationship => {
              const source = getComponentById(relationship.sourceId);
              const target = getComponentById(relationship.targetId);

              if (!source || !target) return null;

              // Check if both components are in visible layers
              const sourceLayer = layerDimensions[source.layer];
              const targetLayer = layerDimensions[target.layer];

              if (!sourceLayer.visible || !targetLayer.visible) return null;

              const isHighlighted = state.highlightedRelationships.includes(relationship.id);
              const isDimmed = state.selectedComponentId !== null && !isHighlighted;

              return (
                <RelationshipLine
                  key={relationship.id}
                  relationship={relationship}
                  sourceComponent={source}
                  targetComponent={target}
                  isHighlighted={isHighlighted}
                  isDimmed={isDimmed}
                  showLabel={true}
                />
              );
            })}
          </g>
        )}

        {/* Architecture nodes */}
        <g className="nodes">
          {filteredComponents.map(component => {
            const layerDim = layerDimensions[component.layer];
            if (!layerDim.visible) return null;

            return (
              <ArchitectureNode
                key={component.id}
                component={component}
                isSelected={state.selectedComponentId === component.id}
                isHovered={state.hoveredComponentId === component.id}
                isHighlighted={state.highlightedRelationships.some(
                  relId => {
                    const rel = filteredRelationships.find(r => r.id === relId);
                    return rel && (rel.sourceId === component.id || rel.targetId === component.id);
                  }
                )}
                isDimmed={isComponentDimmed(component.id)}
                layerColor={getLayerColor(component.layer)}
                onClick={() => handleComponentClick(component.id)}
                onMouseEnter={() => hoverComponent(component.id)}
                onMouseLeave={() => hoverComponent(null)}
              />
            );
          })}
        </g>
      </svg>

      {/* Empty state */}
      {filteredComponents.length === 0 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            padding: 32,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(224,243,255,0.9) 100%)',
            borderRadius: 16,
            boxShadow: '0 8px 32px rgba(0, 120, 212, 0.15)',
            border: '1px solid rgba(255, 255, 255, 0.8)',
          }}
        >
          <p style={{ fontSize: 18, fontWeight: 600, color: '#0078d4', margin: 0 }}>No components match your filters</p>
          <p style={{ fontSize: 14, marginTop: 8, color: '#4a6785', margin: 0 }}>Try adjusting your filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ArchitectureDiagram;
