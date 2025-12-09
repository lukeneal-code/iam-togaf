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
          <AuthorizationIcon size={32} color="#0078d4" />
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
    background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(224,243,255,0.95) 100%)',
    borderBottom: '1px solid rgba(0, 120, 212, 0.1)',
    boxShadow: '0 4px 16px rgba(0, 120, 212, 0.08), inset 0 -1px 0 rgba(255, 255, 255, 0.9)',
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
    background: 'linear-gradient(180deg, #ffffff 0%, #cce5ff 100%)',
    border: '1px solid rgba(255, 255, 255, 0.9)',
    boxShadow: '0 4px 12px rgba(0, 120, 212, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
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
    color: '#0078d4',
    margin: 0,
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    textShadow: '0 1px 0 rgba(255, 255, 255, 0.8)',
  },
  subtitle: {
    fontSize: 13,
    color: '#4a6785',
    margin: 0,
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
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
    padding: '10px 20px',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(224,243,255,0.85) 100%)',
    borderRadius: 12,
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '0 4px 12px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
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
    color: '#0078d4',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    textShadow: '0 1px 0 rgba(255, 255, 255, 0.8)',
  },
  statTotal: {
    fontSize: 14,
    fontWeight: 500,
    color: '#7a9bb8',
  },
  statLabel: {
    fontSize: 11,
    color: '#4a6785',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
  statDivider: {
    width: 1,
    height: 32,
    background: 'linear-gradient(180deg, rgba(0, 120, 212, 0.1) 0%, rgba(0, 120, 212, 0.2) 50%, rgba(0, 120, 212, 0.1) 100%)',
  },
  metadata: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 4,
  },
  version: {
    fontSize: 12,
    color: '#0078d4',
    background: 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 100%)',
    padding: '4px 10px',
    borderRadius: 6,
    border: '1px solid rgba(0, 120, 212, 0.15)',
    boxShadow: '0 1px 3px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    fontWeight: 500,
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
};

export default Header;
