import React from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import { AuthorizationIcon } from '../common/Icons';
import { iamArchitectureConfig } from '../../config/iamArchitecture';

/**
 * Application Header Component
 * Displays the title, organization info, and summary statistics
 */
const Header: React.FC = () => {
  const { state, getFilteredComponents } = useArchitecture();

  const filteredCount = getFilteredComponents().length;
  const totalCount = state.components.length;
  const relationshipCount = state.relationships.length;

  return (
    <header style={styles.header}>
      <div style={styles.leftSection}>
        <div style={styles.logoContainer}>
          <AuthorizationIcon size={32} color="#2563eb" />
        </div>
        <div style={styles.titleContainer}>
          <h1 style={styles.title}>{iamArchitectureConfig.metadata.name}</h1>
          <p style={styles.subtitle}>
            TOGAF-based IAM Architecture Visualization
          </p>
        </div>
      </div>

      <div style={styles.rightSection}>
        <div style={styles.statGroup}>
          <div style={styles.stat}>
            <span style={styles.statValue}>
              {filteredCount}
              {filteredCount !== totalCount && (
                <span style={styles.statTotal}>/{totalCount}</span>
              )}
            </span>
            <span style={styles.statLabel}>Components</span>
          </div>
          <div style={styles.statDivider} />
          <div style={styles.stat}>
            <span style={styles.statValue}>{relationshipCount}</span>
            <span style={styles.statLabel}>Relationships</span>
          </div>
          <div style={styles.statDivider} />
          <div style={styles.stat}>
            <span style={styles.statValue}>4</span>
            <span style={styles.statLabel}>Layers</span>
          </div>
        </div>

        <div style={styles.metadata}>
          <span style={styles.version}>v{iamArchitectureConfig.metadata.version}</span>
        </div>
      </div>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 24px',
    backgroundColor: 'white',
    borderBottom: '1px solid #e2e8f0',
    flexShrink: 0,
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1f2937',
    margin: 0,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    margin: 0,
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
  },
  statGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '8px 16px',
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1f2937',
  },
  statTotal: {
    fontSize: 14,
    fontWeight: 500,
    color: '#94a3b8',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#e2e8f0',
  },
  metadata: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 4,
  },
  version: {
    fontSize: 12,
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    padding: '2px 8px',
    borderRadius: 4,
  },
};

export default Header;
