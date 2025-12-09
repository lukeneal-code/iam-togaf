import React from 'react';
import { LayerToggle, FilterPanel, ViewModeToggle } from '../layers';

/**
 * Sidebar Component
 * Contains layer toggles, filters, and view mode controls
 */
const Sidebar: React.FC = () => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.content}>
        <ViewModeToggle />
        <LayerToggle />
        <FilterPanel />
      </div>
    </aside>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 300,
    height: '100%',
    backgroundColor: '#f8fafc',
    borderRight: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
};

export default Sidebar;
