import React, { useMemo } from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import type { TOGAFLayer, IAMComponent } from '../../types';
import { getSecurityDomainIcon, getLayerIcon } from '../common/Icons';
import { RiskBadge, StatusBadge, DomainBadge } from '../common/Badge';

/**
 * Component List View
 * Displays architecture components in a sortable, searchable list format
 */
const ComponentListView: React.FC = () => {
  const { state, selectComponent, getFilteredComponents } = useArchitecture();

  const filteredComponents = useMemo(() => getFilteredComponents(), [getFilteredComponents]);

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

  const layers: TOGAFLayer[] = ['business', 'application', 'data', 'technology'];

  return (
    <div style={styles.container}>
      <div style={styles.scrollArea}>
        {layers.map(layer => {
          const layerConfig = state.layerConfigs.find(l => l.id === layer);
          const components = componentsByLayer[layer];

          if (!layerConfig?.visible || components.length === 0) return null;

          const LayerIconComponent = getLayerIcon(layer);

          return (
            <div key={layer} style={styles.layerSection}>
              <div
                style={{
                  ...styles.layerHeader,
                  backgroundColor: layerConfig.backgroundColor,
                  borderColor: layerConfig.color,
                }}
              >
                <LayerIconComponent size={20} color={layerConfig.color} />
                <span style={{ ...styles.layerTitle, color: layerConfig.color }}>
                  {layerConfig.name}
                </span>
                <span style={styles.layerCount}>{components.length}</span>
              </div>

              <div style={styles.componentList}>
                {components.map(component => {
                  const isSelected = state.selectedComponentId === component.id;
                  const DomainIconComponent = getSecurityDomainIcon(component.securityDomain);

                  return (
                    <button
                      key={component.id}
                      onClick={() => selectComponent(component.id)}
                      style={{
                        ...styles.componentItem,
                        borderLeftColor: layerConfig.color,
                        backgroundColor: isSelected ? `${layerConfig.color}10` : 'white',
                      }}
                    >
                      <div style={styles.componentIcon}>
                        <DomainIconComponent size={20} color={layerConfig.color} />
                      </div>

                      <div style={styles.componentContent}>
                        <div style={styles.componentHeader}>
                          <h4 style={styles.componentName}>{component.name}</h4>
                          <div style={styles.componentBadges}>
                            <StatusBadge status={component.status} />
                            {component.riskLevel && <RiskBadge level={component.riskLevel} />}
                          </div>
                        </div>
                        <p style={styles.componentDescription}>{component.description}</p>
                        <div style={styles.componentMeta}>
                          <DomainBadge domain={component.securityDomain} />
                          {component.capabilities && (
                            <span style={styles.capabilityCount}>
                              {component.capabilities.length} capabilities
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={styles.componentArrow}>→</div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filteredComponents.length === 0 && (
          <div style={styles.emptyState}>
            <p style={styles.emptyTitle}>No components match your filters</p>
            <p style={styles.emptyText}>Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
  },
  scrollArea: {
    height: '100%',
    overflowY: 'auto',
    padding: 16,
  },
  layerSection: {
    marginBottom: 24,
  },
  layerHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 16px',
    borderRadius: 8,
    borderLeft: '4px solid',
    marginBottom: 12,
  },
  layerTitle: {
    fontSize: 14,
    fontWeight: 600,
    flex: 1,
  },
  layerCount: {
    fontSize: 12,
    color: '#64748b',
    backgroundColor: 'white',
    padding: '2px 8px',
    borderRadius: 12,
  },
  componentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  componentItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    borderLeft: '3px solid',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    transition: 'all 0.15s ease',
  },
  componentIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  componentContent: {
    flex: 1,
    minWidth: 0,
  },
  componentHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 4,
  },
  componentName: {
    fontSize: 15,
    fontWeight: 600,
    color: '#1f2937',
    margin: 0,
  },
  componentBadges: {
    display: 'flex',
    gap: 6,
    flexShrink: 0,
  },
  componentDescription: {
    fontSize: 13,
    color: '#64748b',
    margin: 0,
    marginBottom: 8,
    lineHeight: 1.5,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  componentMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  capabilityCount: {
    fontSize: 12,
    color: '#94a3b8',
  },
  componentArrow: {
    color: '#94a3b8',
    fontSize: 18,
    flexShrink: 0,
    alignSelf: 'center',
  },
  emptyState: {
    textAlign: 'center',
    padding: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 500,
    color: '#1f2937',
    margin: 0,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748b',
    margin: 0,
  },
};

export default ComponentListView;
