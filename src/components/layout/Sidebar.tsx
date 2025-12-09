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
    background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(224,243,255,0.8) 100%)',
    borderRight: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '4px 0 16px rgba(0, 120, 212, 0.08)',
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
