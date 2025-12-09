import React, { useMemo } from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import type { TOGAFLayer, SecurityDomain, IAMComponent } from '../../types';
import { getSecurityDomainIcon, securityDomainColors } from '../common/Icons';

/**
 * Component Matrix View
 * Displays components in a matrix of TOGAF layers vs Security domains
 */
const ComponentMatrixView: React.FC = () => {
  const { state, selectComponent, getFilteredComponents } = useArchitecture();

  const filteredComponents = useMemo(() => getFilteredComponents(), [getFilteredComponents]);

  const layers: TOGAFLayer[] = ['business', 'application', 'data', 'technology'];
  const domains: SecurityDomain[] = [
    'identity',
    'authentication',
    'authorization',
    'governance',
    'monitoring',
    'infrastructure',
  ];

  // Create matrix data
  const matrix = useMemo(() => {
    const data: Record<TOGAFLayer, Record<SecurityDomain, IAMComponent[]>> = {
      business: { identity: [], authentication: [], authorization: [], governance: [], monitoring: [], infrastructure: [] },
      application: { identity: [], authentication: [], authorization: [], governance: [], monitoring: [], infrastructure: [] },
      data: { identity: [], authentication: [], authorization: [], governance: [], monitoring: [], infrastructure: [] },
      technology: { identity: [], authentication: [], authorization: [], governance: [], monitoring: [], infrastructure: [] },
    };

    filteredComponents.forEach(component => {
      data[component.layer][component.securityDomain].push(component);
    });

    return data;
  }, [filteredComponents]);

  return (
    <div style={styles.container}>
      <div style={styles.scrollArea}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.cornerCell}></th>
              {domains.map(domain => {
                const IconComponent = getSecurityDomainIcon(domain);
                const color = securityDomainColors[domain];

                return (
                  <th key={domain} style={styles.headerCell}>
                    <div style={styles.headerContent}>
                      <IconComponent size={18} color={color} />
                      <span style={{ ...styles.headerLabel, color }}>
                        {domain.charAt(0).toUpperCase() + domain.slice(1)}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {layers.map(layer => {
              const layerConfig = state.layerConfigs.find(l => l.id === layer);

              if (!layerConfig?.visible) return null;

              return (
                <tr key={layer}>
                  <td
                    style={{
                      ...styles.rowHeader,
                      backgroundColor: layerConfig.backgroundColor,
                      borderLeftColor: layerConfig.color,
                    }}
                  >
                    <span style={{ ...styles.rowLabel, color: layerConfig.color }}>
                      {layerConfig.name.replace(' Architecture', '')}
                    </span>
                  </td>
                  {domains.map(domain => {
                    const components = matrix[layer][domain];
                    const domainColor = securityDomainColors[domain];

                    return (
                      <td key={`${layer}-${domain}`} style={styles.cell}>
                        {components.length > 0 ? (
                          <div style={styles.componentStack}>
                            {components.map(component => {
                              const isSelected = state.selectedComponentId === component.id;

                              return (
                                <button
                                  key={component.id}
                                  onClick={() => selectComponent(component.id)}
                                  style={{
                                    ...styles.componentChip,
                                    backgroundColor: isSelected ? `${domainColor}20` : '#f8fafc',
                                    borderColor: isSelected ? domainColor : '#e2e8f0',
                                  }}
                                  title={component.description}
                                >
                                  <span
                                    style={{
                                      ...styles.componentDot,
                                      backgroundColor: layerConfig.color,
                                    }}
                                  />
                                  <span style={styles.componentChipName}>
                                    {component.name.length > 20
                                      ? component.name.substring(0, 18) + '...'
                                      : component.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <span style={styles.emptyCell}>—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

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
    overflow: 'auto',
    padding: 16,
  },
  table: {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: 4,
    tableLayout: 'fixed',
  },
  cornerCell: {
    width: 140,
    minWidth: 140,
  },
  headerCell: {
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    verticalAlign: 'middle',
  },
  headerContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'capitalize',
  },
  rowHeader: {
    padding: 12,
    borderRadius: 8,
    borderLeft: '4px solid',
    verticalAlign: 'middle',
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  cell: {
    padding: 8,
    backgroundColor: '#fafafa',
    borderRadius: 8,
    verticalAlign: 'top',
    minHeight: 80,
  },
  componentStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  componentChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 10px',
    borderRadius: 6,
    border: '1px solid',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    transition: 'all 0.15s ease',
    fontSize: 12,
  },
  componentDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    flexShrink: 0,
  },
  componentChipName: {
    color: '#374151',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  emptyCell: {
    color: '#d1d5db',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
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

export default ComponentMatrixView;
