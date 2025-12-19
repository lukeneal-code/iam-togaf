import React, { useState } from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import type {
  SecurityDomain,
  ComponentStatus,
  RiskLevel,
  ComplianceFramework,
} from '../../types';
import {
  FilterIcon,
  SearchIcon,
  getSecurityDomainIcon,
  securityDomainColors,
  riskLevelColors,
} from '../common/Icons';

/**
 * Filter Panel Component
 * Provides comprehensive filtering options for the architecture diagram
 */
const FilterPanel: React.FC = () => {
  const {
    state,
    setFilterDomains,
    setFilterStatus,
    setFilterRisk,
    setFilterCompliance,
    setSearchQuery,
    resetFilters,
  } = useArchitecture();

  const [isExpanded, setIsExpanded] = useState(true);

  // Available options
  const securityDomains: SecurityDomain[] = [
    'identity',
    'authentication',
    'authorization',
    'governance',
    'monitoring',
    'infrastructure',
  ];

  const statuses: ComponentStatus[] = ['active', 'planned', 'deprecated', 'inactive'];
  const riskLevels: RiskLevel[] = ['critical', 'high', 'medium', 'low'];
  const complianceFrameworks: ComplianceFramework[] = [
    'SOC2',
    'ISO27001',
    'NIST',
    'GDPR',
    'HIPAA',
    'PCI-DSS',
    'FedRAMP',
  ];

  // Toggle handlers
  const toggleDomain = (domain: SecurityDomain) => {
    const current = state.filters.securityDomains;
    if (current.includes(domain)) {
      setFilterDomains(current.filter(d => d !== domain));
    } else {
      setFilterDomains([...current, domain]);
    }
  };

  const toggleStatus = (status: ComponentStatus) => {
    const current = state.filters.status;
    if (current.includes(status)) {
      setFilterStatus(current.filter(s => s !== status));
    } else {
      setFilterStatus([...current, status]);
    }
  };

  const toggleRisk = (risk: RiskLevel) => {
    const current = state.filters.riskLevels;
    if (current.includes(risk)) {
      setFilterRisk(current.filter(r => r !== risk));
    } else {
      setFilterRisk([...current, risk]);
    }
  };

  const toggleCompliance = (framework: ComplianceFramework) => {
    const current = state.filters.complianceFrameworks;
    if (current.includes(framework)) {
      setFilterCompliance(current.filter(f => f !== framework));
    } else {
      setFilterCompliance([...current, framework]);
    }
  };

  // Check if any filters are active
  const hasActiveFilters =
    state.filters.securityDomains.length < securityDomains.length ||
    state.filters.status.length < statuses.length ||
    state.filters.riskLevels.length < riskLevels.length ||
    state.filters.complianceFrameworks.length > 0 ||
    state.filters.searchQuery !== '';

  return (
    <div className="filter-panel" style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={styles.headerButton}
        >
          <FilterIcon size={18} color="#374151" />
          <span style={styles.headerTitle}>Filters</span>
          {hasActiveFilters && <span style={styles.activeIndicator} />}
          <span style={styles.expandIcon}>{isExpanded ? '−' : '+'}</span>
        </button>
        {hasActiveFilters && (
          <button onClick={resetFilters} style={styles.resetButton}>
            Reset
          </button>
        )}
      </div>

      {isExpanded && (
        <div style={styles.content}>
          {/* Search */}
          <div style={styles.section}>
            <div style={styles.searchContainer}>
              <SearchIcon size={16} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search components..."
                value={state.filters.searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
            </div>
          </div>

          {/* Security Domains */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Security Domains</h4>
            <div style={styles.chipContainer}>
              {securityDomains.map(domain => {
                const isActive = state.filters.securityDomains.includes(domain);
                const IconComponent = getSecurityDomainIcon(domain);
                const color = securityDomainColors[domain];

                return (
                  <button
                    key={domain}
                    onClick={() => toggleDomain(domain)}
                    style={{
                      ...styles.chip,
                      backgroundColor: isActive ? `${color}15` : '#f8fafc',
                      borderColor: isActive ? color : '#e2e8f0',
                      color: isActive ? color : '#64748b',
                    }}
                  >
                    <IconComponent size={14} color={isActive ? color : '#94a3b8'} />
                    <span style={styles.chipLabel}>
                      {domain.charAt(0).toUpperCase() + domain.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Status</h4>
            <div style={styles.chipContainer}>
              {statuses.map(status => {
                const isActive = state.filters.status.includes(status);
                const statusColors: Record<ComponentStatus, string> = {
                  active: '#16a34a',
                  planned: '#2563eb',
                  deprecated: '#ea580c',
                  inactive: '#6b7280',
                };
                const color = statusColors[status];

                return (
                  <button
                    key={status}
                    onClick={() => toggleStatus(status)}
                    style={{
                      ...styles.chip,
                      backgroundColor: isActive ? `${color}15` : '#f8fafc',
                      borderColor: isActive ? color : '#e2e8f0',
                      color: isActive ? color : '#64748b',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: color,
                        opacity: isActive ? 1 : 0.4,
                      }}
                    />
                    <span style={styles.chipLabel}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Risk Level */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Risk Level</h4>
            <div style={styles.chipContainer}>
              {riskLevels.map(risk => {
                const isActive = state.filters.riskLevels.includes(risk);
                const color = riskLevelColors[risk];

                return (
                  <button
                    key={risk}
                    onClick={() => toggleRisk(risk)}
                    style={{
                      ...styles.chip,
                      backgroundColor: isActive ? `${color}15` : '#f8fafc',
                      borderColor: isActive ? color : '#e2e8f0',
                      color: isActive ? color : '#64748b',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 2,
                        backgroundColor: color,
                        opacity: isActive ? 1 : 0.4,
                      }}
                    />
                    <span style={styles.chipLabel}>
                      {risk.charAt(0).toUpperCase() + risk.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compliance Frameworks */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Compliance Frameworks</h4>
            <div style={styles.chipContainer}>
              {complianceFrameworks.map(framework => {
                const isActive = state.filters.complianceFrameworks.includes(framework);

                return (
                  <button
                    key={framework}
                    onClick={() => toggleCompliance(framework)}
                    style={{
                      ...styles.chip,
                      backgroundColor: isActive ? '#3b82f615' : '#f8fafc',
                      borderColor: isActive ? '#3b82f6' : '#e2e8f0',
                      color: isActive ? '#3b82f6' : '#64748b',
                    }}
                  >
                    <span style={styles.chipLabel}>{framework}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(224,243,255,0.9) 100%)',
    borderRadius: 12,
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '0 4px 16px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: '1px solid rgba(0, 120, 212, 0.1)',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(224,243,255,0.3) 100%)',
  },
  headerButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#0078d4',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    textShadow: '0 1px 0 rgba(255, 255, 255, 0.8)',
  },
  activeIndicator: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    backgroundColor: '#0078d4',
    boxShadow: '0 0 6px rgba(0, 120, 212, 0.5)',
  },
  expandIcon: {
    fontSize: 16,
    color: '#4a6785',
    marginLeft: 4,
  },
  resetButton: {
    fontSize: 12,
    color: '#0078d4',
    background: 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 100%)',
    border: '1px solid rgba(0, 120, 212, 0.2)',
    cursor: 'pointer',
    padding: '4px 10px',
    borderRadius: 6,
    fontWeight: 500,
    boxShadow: '0 1px 3px rgba(0, 120, 212, 0.1)',
    transition: 'all 0.2s ease',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: '#4a6785',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    margin: 0,
    marginBottom: 10,
    textShadow: '0 1px 0 rgba(255, 255, 255, 0.8)',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 12px',
    background: 'linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%)',
    borderRadius: 10,
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: 'inset 0 1px 3px rgba(0, 120, 212, 0.05), 0 1px 0 rgba(255, 255, 255, 0.9)',
  },
  searchInput: {
    flex: 1,
    border: 'none',
    background: 'none',
    fontSize: 14,
    color: '#1a3a5c',
    outline: 'none',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
  chipContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 10px',
    borderRadius: 8,
    border: '1px solid',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 500,
    transition: 'all 0.2s ease',
    boxShadow: '0 1px 3px rgba(0, 120, 212, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
  chipLabel: {
    whiteSpace: 'nowrap',
  },
};

export default FilterPanel;
