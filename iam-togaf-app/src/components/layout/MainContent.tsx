import React from 'react';
import { useArchitecture } from '../../context/ArchitectureContext';
import { ArchitectureDiagram } from '../diagrams';
import ComponentListView from './ComponentListView';
import ComponentMatrixView from './ComponentMatrixView';

/**
 * Main Content Component
 * Renders the appropriate view based on the current view mode
 */
const MainContent: React.FC = () => {
  const { state } = useArchitecture();

  const renderView = () => {
    switch (state.viewMode) {
      case 'list':
        return <ComponentListView />;
      case 'matrix':
        return <ComponentMatrixView />;
      case 'diagram':
      default:
        return <ArchitectureDiagram />;
    }
  };

  return (
    <main style={styles.main}>
      {renderView()}
    </main>
  );
};

const styles: Record<string, React.CSSProperties> = {
  main: {
    flex: 1,
    overflow: 'hidden',
    padding: 16,
    backgroundColor: '#f8fafc',
  },
};

export default MainContent;
