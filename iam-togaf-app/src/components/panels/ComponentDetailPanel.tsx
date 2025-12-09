import React from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import type {
  BusinessComponent,
  ApplicationComponent,
  DataComponent,
  TechnologyComponent,
} from '../../types';
import {
  CloseIcon,
  getSecurityDomainIcon,
  LinkIcon,
} from '../common/Icons';
import {
  RiskBadge,
  StatusBadge,
  ComplianceBadge,
  LayerBadge,
  DomainBadge,
} from '../common/Badge';

/**
 * Component Detail Panel
 * Displays detailed information about a selected architecture component
 */
const ComponentDetailPanel: React.FC = () => {
  const {
    state,
    selectComponent,
    getComponentById,
    getRelationshipsForComponent,
    getConnectedComponents,
  } = useArchitecture();

  const selectedId = state.selectedComponentId;
  const component = selectedId ? getComponentById(selectedId) : null;

  if (!component) {
    return (
      <div className="component-detail-panel-empty" style={styles.emptyPanel}>
        <div style={styles.emptyContent}>
          <div style={styles.emptyIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" rx="1" stroke="#cbd5e1" strokeWidth="2" />
              <rect x="14" y="3" width="7" height="7" rx="1" stroke="#cbd5e1" strokeWidth="2" />
              <rect x="3" y="14" width="7" height="7" rx="1" stroke="#cbd5e1" strokeWidth="2" />
              <rect x="14" y="14" width="7" height="7" rx="1" stroke="#cbd5e1" strokeWidth="2" />
            </svg>
          </div>
          <h3 style={styles.emptyTitle}>Select a Component</h3>
          <p style={styles.emptyText}>
            Click on any component in the diagram to view its details, relationships, and compliance information.
          </p>
        </div>
      </div>
    );
  }

  const relationships = getRelationshipsForComponent(component.id);
  const connectedComponents = getConnectedComponents(component.id);
  const layerConfig = state.layerConfigs.find(l => l.id === component.layer);
  const DomainIconComponent = getSecurityDomainIcon(component.securityDomain);

  // Type-specific details
  const renderTypeSpecificDetails = () => {
    switch (component.layer) {
      case 'business':
        return <BusinessDetails component={component as BusinessComponent} />;
      case 'application':
        return <ApplicationDetails component={component as ApplicationComponent} />;
      case 'data':
        return <DataDetails component={component as DataComponent} />;
      case 'technology':
        return <TechnologyDetails component={component as TechnologyComponent} />;
      default:
        return null;
    }
  };

  return (
    <div className="component-detail-panel" style={styles.panel}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div style={{ ...styles.layerIndicator, backgroundColor: layerConfig?.color || '#6b7280' }} />
          <button
            onClick={() => selectComponent(null)}
            style={styles.closeButton}
            aria-label="Close panel"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div style={styles.headerContent}>
          <div style={styles.iconContainer}>
            <DomainIconComponent size={28} color={layerConfig?.color || '#6b7280'} />
          </div>
          <div style={styles.headerText}>
            <h2 style={styles.componentName}>{component.name}</h2>
            <p style={styles.componentDescription}>{component.description}</p>
          </div>
        </div>

        {/* Badges */}
        <div style={styles.badgeContainer}>
          <StatusBadge status={component.status} />
          {component.riskLevel && <RiskBadge level={component.riskLevel} />}
          <LayerBadge
            layer={component.layer}
            color={layerConfig?.color || '#6b7280'}
            backgroundColor={layerConfig?.backgroundColor || '#f3f4f6'}
          />
          <DomainBadge domain={component.securityDomain} />
        </div>
      </div>

      {/* Scrollable content */}
      <div style={styles.content}>
        {/* Capabilities */}
        {component.capabilities && component.capabilities.length > 0 && (
          <Section title="Capabilities">
            <ul style={styles.list}>
              {component.capabilities.map((cap, index) => (
                <li key={index} style={styles.listItem}>
                  <span style={styles.bullet}>•</span>
                  {cap}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Type-specific details */}
        {renderTypeSpecificDetails()}

        {/* Technical Specifications */}
        {component.technicalSpec && (
          <Section title="Technical Specifications">
            <div style={styles.specGrid}>
              {component.technicalSpec.protocol && (
                <SpecItem label="Protocols" value={component.technicalSpec.protocol.join(', ')} />
              )}
              {component.technicalSpec.encryption && (
                <SpecItem label="Encryption" value={component.technicalSpec.encryption} />
              )}
              {component.technicalSpec.availability && (
                <SpecItem label="Availability" value={component.technicalSpec.availability} />
              )}
              {component.technicalSpec.vendor && (
                <SpecItem label="Vendor" value={component.technicalSpec.vendor} />
              )}
              {component.technicalSpec.ports && (
                <SpecItem label="Ports" value={component.technicalSpec.ports.join(', ')} />
              )}
            </div>
          </Section>
        )}

        {/* Compliance */}
        {component.compliance && component.compliance.length > 0 && (
          <Section title="Compliance">
            <div style={styles.complianceList}>
              {component.compliance.map((comp, index) => (
                <div key={index} style={styles.complianceItem}>
                  <div style={styles.complianceHeader}>
                    <ComplianceBadge framework={comp.framework} status={comp.status} />
                  </div>
                  <div style={styles.complianceControls}>
                    Controls: {comp.controls.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Relationships */}
        {relationships.length > 0 && (
          <Section title="Relationships">
            <div style={styles.relationshipList}>
              {relationships.map(rel => {
                const isSource = rel.sourceId === component.id;
                const connectedId = isSource ? rel.targetId : rel.sourceId;
                const connectedComp = connectedComponents.find(c => c.id === connectedId);

                if (!connectedComp) return null;

                return (
                  <button
                    key={rel.id}
                    onClick={() => selectComponent(connectedId)}
                    style={styles.relationshipItem}
                  >
                    <div style={styles.relationshipIcon}>
                      <LinkIcon size={16} color="#64748b" />
                    </div>
                    <div style={styles.relationshipContent}>
                      <span style={styles.relationshipType}>
                        {isSource ? rel.type.replace(/_/g, ' ') : `${rel.type.replace(/_/g, ' ')} (from)`}
                      </span>
                      <span style={styles.relationshipTarget}>{connectedComp.name}</span>
                    </div>
                    <div style={styles.relationshipArrow}>→</div>
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {/* Metadata */}
        <Section title="Metadata">
          <div style={styles.metadataGrid}>
            <MetadataItem label="Component ID" value={component.id} />
            {component.owner && <MetadataItem label="Owner" value={component.owner} />}
            {component.lastUpdated && (
              <MetadataItem label="Last Updated" value={new Date(component.lastUpdated).toLocaleDateString()} />
            )}
          </div>
        </Section>
      </div>
    </div>
  );
};

/**
 * Section component for organizing panel content
 */
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={styles.section}>
    <h3 style={styles.sectionTitle}>{title}</h3>
    {children}
  </div>
);

/**
 * Specification item component
 */
const SpecItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={styles.specItem}>
    <span style={styles.specLabel}>{label}</span>
    <span style={styles.specValue}>{value}</span>
  </div>
);

/**
 * Metadata item component
 */
const MetadataItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={styles.metadataItem}>
    <span style={styles.metadataLabel}>{label}</span>
    <span style={styles.metadataValue}>{value}</span>
  </div>
);

/**
 * Business layer specific details
 */
const BusinessDetails: React.FC<{ component: BusinessComponent }> = ({ component }) => (
  <>
    {component.businessCapabilities && component.businessCapabilities.length > 0 && (
      <Section title="Business Capabilities">
        <div style={styles.tagContainer}>
          {component.businessCapabilities.map((cap, index) => (
            <span key={index} style={styles.tag}>{cap}</span>
          ))}
        </div>
      </Section>
    )}
    {component.stakeholders && component.stakeholders.length > 0 && (
      <Section title="Stakeholders">
        <div style={styles.tagContainer}>
          {component.stakeholders.map((stakeholder, index) => (
            <span key={index} style={styles.tag}>{stakeholder}</span>
          ))}
        </div>
      </Section>
    )}
    {component.kpis && component.kpis.length > 0 && (
      <Section title="KPIs">
        <ul style={styles.list}>
          {component.kpis.map((kpi, index) => (
            <li key={index} style={styles.listItem}>
              <span style={styles.bullet}>•</span>
              {kpi}
            </li>
          ))}
        </ul>
      </Section>
    )}
  </>
);

/**
 * Application layer specific details
 */
const ApplicationDetails: React.FC<{ component: ApplicationComponent }> = ({ component }) => (
  <>
    <Section title="Application Details">
      <div style={styles.specGrid}>
        <SpecItem label="Type" value={component.applicationType} />
        {component.deploymentModel && (
          <SpecItem label="Deployment" value={component.deploymentModel} />
        )}
      </div>
    </Section>
    {component.apis && component.apis.length > 0 && (
      <Section title="APIs & Interfaces">
        <div style={styles.tagContainer}>
          {component.apis.map((api, index) => (
            <span key={index} style={styles.tag}>{api}</span>
          ))}
        </div>
      </Section>
    )}
  </>
);

/**
 * Data layer specific details
 */
const DataDetails: React.FC<{ component: DataComponent }> = ({ component }) => (
  <>
    <Section title="Data Details">
      <div style={styles.specGrid}>
        <SpecItem label="Data Type" value={component.dataType} />
        {component.dataClassification && (
          <SpecItem label="Classification" value={component.dataClassification} />
        )}
        {component.retention && (
          <SpecItem label="Retention" value={component.retention} />
        )}
        {component.encryption && (
          <SpecItem label="Encryption" value={component.encryption} />
        )}
        {component.backupStrategy && (
          <SpecItem label="Backup" value={component.backupStrategy} />
        )}
      </div>
    </Section>
  </>
);

/**
 * Technology layer specific details
 */
const TechnologyDetails: React.FC<{ component: TechnologyComponent }> = ({ component }) => (
  <>
    <Section title="Technology Details">
      <div style={styles.specGrid}>
        <SpecItem label="Type" value={component.technologyType} />
        {component.environment && (
          <SpecItem label="Environment" value={component.environment} />
        )}
        {component.highAvailability !== undefined && (
          <SpecItem label="High Availability" value={component.highAvailability ? 'Yes' : 'No'} />
        )}
        {component.disasterRecovery && (
          <SpecItem label="DR Strategy" value={component.disasterRecovery} />
        )}
      </div>
    </Section>
  </>
);

/**
 * Styles
 */
const styles: Record<string, React.CSSProperties> = {
  panel: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: 'white',
    borderLeft: '1px solid #e2e8f0',
    overflow: 'hidden',
  },
  emptyPanel: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: 'white',
    borderLeft: '1px solid #e2e8f0',
  },
  emptyContent: {
    textAlign: 'center',
    padding: 32,
    maxWidth: 280,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#1f2937',
    margin: 0,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748b',
    margin: 0,
    lineHeight: 1.5,
  },
  header: {
    padding: 20,
    borderBottom: '1px solid #e2e8f0',
    flexShrink: 0,
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  layerIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  closeButton: {
    background: 'none',
    border: 'none',
    padding: 4,
    cursor: 'pointer',
    borderRadius: 4,
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContent: {
    display: 'flex',
    gap: 16,
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  headerText: {
    flex: 1,
    minWidth: 0,
  },
  componentName: {
    fontSize: 18,
    fontWeight: 600,
    color: '#1f2937',
    margin: 0,
    marginBottom: 4,
    lineHeight: 1.3,
  },
  componentDescription: {
    fontSize: 13,
    color: '#64748b',
    margin: 0,
    lineHeight: 1.5,
  },
  badgeContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    margin: 0,
    marginBottom: 12,
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  listItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 6,
    lineHeight: 1.5,
  },
  bullet: {
    color: '#9ca3af',
    flexShrink: 0,
  },
  specGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 12,
  },
  specItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  specLabel: {
    fontSize: 11,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  specValue: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: 500,
  },
  complianceList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  complianceItem: {
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
  },
  complianceHeader: {
    marginBottom: 8,
  },
  complianceControls: {
    fontSize: 12,
    color: '#64748b',
  },
  relationshipList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  relationshipItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    transition: 'all 0.15s ease',
  },
  relationshipIcon: {
    flexShrink: 0,
  },
  relationshipContent: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  relationshipType: {
    fontSize: 11,
    color: '#64748b',
    textTransform: 'capitalize',
  },
  relationshipTarget: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  relationshipArrow: {
    color: '#9ca3af',
    fontSize: 16,
    flexShrink: 0,
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: '#f1f5f9',
    borderRadius: 4,
    fontSize: 13,
    color: '#475569',
  },
  metadataGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  metadataItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #f1f5f9',
  },
  metadataLabel: {
    fontSize: 13,
    color: '#64748b',
  },
  metadataValue: {
    fontSize: 13,
    color: '#1f2937',
    fontFamily: 'monospace',
  },
};

export default ComponentDetailPanel;
