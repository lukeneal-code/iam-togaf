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
                backgroundColor: isActive ? '#3b82f6' : 'white',
                color: isActive ? 'white' : '#64748b',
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
          backgroundColor: state.showRelationships ? '#10b98115' : 'white',
          borderColor: state.showRelationships ? '#10b981' : '#e2e8f0',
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
    backgroundColor: 'white',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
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
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#e2e8f0',
  },
  relationshipButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 12px',
    border: '1px solid',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    backgroundColor: 'white',
  },
  relationshipLabel: {
    fontSize: 13,
    fontWeight: 500,
  },
};

export default ViewModeToggle;
