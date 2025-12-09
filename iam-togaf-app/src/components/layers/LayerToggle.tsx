import React from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import { getLayerIcon, EyeIcon, EyeOffIcon } from '../common/Icons';

/**
 * Layer Toggle Component
 * Allows users to show/hide individual TOGAF architecture layers
 */
const LayerToggle: React.FC = () => {
  const { state, toggleLayer } = useArchitecture();

  return (
    <div className="layer-toggle" style={styles.container}>
      <h3 style={styles.title}>Architecture Layers</h3>
      <div style={styles.layerList}>
        {state.layerConfigs.map(layer => {
          const IconComponent = getLayerIcon(layer.id);
          const isVisible = layer.visible;

          return (
            <button
              key={layer.id}
              onClick={() => toggleLayer(layer.id)}
              style={{
                ...styles.layerButton,
                opacity: isVisible ? 1 : 0.5,
                backgroundColor: isVisible ? layer.backgroundColor : '#f1f5f9',
              }}
              aria-pressed={isVisible}
              aria-label={`${isVisible ? 'Hide' : 'Show'} ${layer.name}`}
            >
              <div
                style={{
                  ...styles.layerIndicator,
                  backgroundColor: layer.color,
                }}
              />
              <div style={styles.layerContent}>
                <div style={styles.layerHeader}>
                  <IconComponent size={18} color={layer.color} />
                  <span style={{ ...styles.layerName, color: layer.color }}>
                    {layer.name.replace(' Architecture', '')}
                  </span>
                </div>
              </div>
              <div style={styles.visibilityIcon}>
                {isVisible ? (
                  <EyeIcon size={16} color="#64748b" />
                ) : (
                  <EyeOffIcon size={16} color="#94a3b8" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
  },
  title: {
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    margin: 0,
    marginBottom: 12,
  },
  layerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  layerButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    textAlign: 'left',
  },
  layerIndicator: {
    width: 4,
    height: 32,
    borderRadius: 2,
    flexShrink: 0,
  },
  layerContent: {
    flex: 1,
    minWidth: 0,
  },
  layerHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  layerName: {
    fontSize: 14,
    fontWeight: 500,
  },
  visibilityIcon: {
    flexShrink: 0,
    opacity: 0.7,
  },
};

export default LayerToggle;
