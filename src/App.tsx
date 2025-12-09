import React from 'react';
import { ArchitectureProvider } from './context/ArchitectureContext';
import { Header, Sidebar, MainContent } from './components/layout';
import { ComponentDetailPanel } from './components/panels';
import './App.css';

/**
 * IAM-TOGAF Architecture Visualization Application
 *
 * A comprehensive React application that visualizes IAM (Identity and Access Management)
 * architecture using the TOGAF (The Open Group Architecture Framework) methodology.
 *
 * Features:
 * - Interactive architecture diagrams across four TOGAF layers
 * - Component filtering by security domain, status, risk level, and compliance
 * - Multiple view modes: Diagram, List, and Matrix
 * - Detailed component information panels
 * - Relationship visualization between components
 */
function App() {
  return (
    <ArchitectureProvider>
      <div className="app" style={styles.app}>
        <Header />
        <div style={styles.body}>
          <Sidebar />
          <MainContent />
          <div style={styles.detailPanel}>
            <ComponentDetailPanel />
          </div>
        </div>
      </div>
    </ArchitectureProvider>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    background: 'linear-gradient(180deg, #87ceeb 0%, #e0f3ff 50%, #f0f9ff 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, sans-serif",
  },
  body: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  detailPanel: {
    width: 380,
    flexShrink: 0,
    overflow: 'hidden',
  },
};

export default App;
