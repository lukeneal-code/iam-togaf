import React from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import { DiagramIcon, ListIcon, MatrixIcon, LinkIcon } from '../common/Icons';

/**
 * View Mode Toggle Component
 * Allows switching between diagram, list, and matrix views
 */
const ViewModeToggle: React.FC = () => {
  const { state, setViewMode, toggleRelationships } = useArchitecture();

  const viewModes = [
    { id: 'diagram' as const, label: 'Diagram', icon: DiagramIcon },
    { id: 'list' as const, label: 'List', icon: ListIcon },
    { id: 'matrix' as const, label: 'Matrix', icon: MatrixIcon },
  ];

  return (
    <div className="view-mode-toggle" style={styles.container}>
      <div style={styles.viewModes}>
        {viewModes.map(mode => {
          const IconComponent = mode.icon;
          const isActive = state.viewMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              style={{
                ...styles.modeButton,
                background: isActive
                  ? 'linear-gradient(180deg, #0078d4 0%, #106ebe 100%)'
                  : 'linear-gradient(180deg, #ffffff 0%, #e6f2ff 50%, #cce5ff 100%)',
                color: isActive ? 'white' : '#4a6785',
                boxShadow: isActive
                  ? '0 4px 8px rgba(0, 120, 212, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  : '0 2px 4px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
              }}
              aria-pressed={isActive}
              aria-label={`${mode.label} view`}
              title={`${mode.label} view`}
            >
              <IconComponent size={18} color={isActive ? 'white' : '#64748b'} />
            </button>
          );
        })}
      </div>

      <div style={styles.divider} />

      <button
        onClick={toggleRelationships}
        style={{
          ...styles.relationshipButton,
          background: state.showRelationships
            ? 'linear-gradient(180deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.25) 100%)'
            : 'linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%)',
          borderColor: state.showRelationships ? '#10b981' : 'rgba(255, 255, 255, 0.6)',
          boxShadow: state.showRelationships
            ? '0 2px 8px rgba(16, 185, 129, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5)'
            : '0 2px 4px rgba(0, 120, 212, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        }}
        aria-pressed={state.showRelationships}
        title={state.showRelationships ? 'Hide relationships' : 'Show relationships'}
      >
        <LinkIcon size={16} color={state.showRelationships ? '#10b981' : '#94a3b8'} />
        <span
          style={{
            ...styles.relationshipLabel,
            color: state.showRelationships ? '#10b981' : '#64748b',
          }}
        >
          Relationships
        </span>
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 8,
    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(224,243,255,0.9) 100%)',
    borderRadius: 10,
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '0 4px 16px rgba(0, 120, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
  },
  viewModes: {
    display: 'flex',
    gap: 4,
  },
  modeButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 120, 212, 0.1)',
  },
  divider: {
    width: 1,
    height: 24,
    background: 'linear-gradient(180deg, rgba(0, 120, 212, 0.1) 0%, rgba(0, 120, 212, 0.2) 50%, rgba(0, 120, 212, 0.1) 100%)',
  },
  relationshipButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 12px',
    border: '1px solid rgba(255, 255, 255, 0.6)',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    background: 'linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%)',
    boxShadow: '0 2px 4px rgba(0, 120, 212, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
  },
  relationshipLabel: {
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
};

export default ViewModeToggle;
