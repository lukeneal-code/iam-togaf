import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import type {
  AppState,
  IAMComponent,
  Relationship,
  FilterState,
  LayerConfig,
  TOGAFLayer,
  SecurityDomain,
  ComponentStatus,
  RiskLevel,
  ComplianceFramework,
} from '../types';
import { iamArchitectureConfig } from '../config/iamArchitecture';

/**
 * Action types for the architecture reducer
 */
type ArchitectureAction =
  | { type: 'SELECT_COMPONENT'; payload: string | null }
  | { type: 'HOVER_COMPONENT'; payload: string | null }
  | { type: 'TOGGLE_LAYER'; payload: TOGAFLayer }
  | { type: 'SET_LAYER_VISIBILITY'; payload: { layer: TOGAFLayer; visible: boolean } }
  | { type: 'SET_FILTER_LAYERS'; payload: TOGAFLayer[] }
  | { type: 'SET_FILTER_DOMAINS'; payload: SecurityDomain[] }
  | { type: 'SET_FILTER_STATUS'; payload: ComponentStatus[] }
  | { type: 'SET_FILTER_RISK'; payload: RiskLevel[] }
  | { type: 'SET_FILTER_COMPLIANCE'; payload: ComplianceFramework[] }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_VIEW_MODE'; payload: 'diagram' | 'list' | 'matrix' }
  | { type: 'TOGGLE_RELATIONSHIPS' }
  | { type: 'HIGHLIGHT_RELATIONSHIPS'; payload: string[] }
  | { type: 'LOAD_CONFIG'; payload: { components: IAMComponent[]; relationships: Relationship[]; layers: LayerConfig[] } };

/**
 * Initial filter state with all options enabled
 */
const initialFilters: FilterState = {
  layers: ['business', 'application', 'data', 'technology'],
  securityDomains: ['identity', 'authentication', 'authorization', 'governance', 'monitoring', 'infrastructure'],
  status: ['active', 'planned', 'deprecated', 'inactive'],
  riskLevels: ['critical', 'high', 'medium', 'low'],
  searchQuery: '',
  complianceFrameworks: [],
};

/**
 * Initial application state
 */
const initialState: AppState = {
  components: iamArchitectureConfig.components,
  relationships: iamArchitectureConfig.relationships,
  selectedComponentId: null,
  hoveredComponentId: null,
  filters: initialFilters,
  layerConfigs: iamArchitectureConfig.layers,
  viewMode: 'diagram',
  showRelationships: true,
  highlightedRelationships: [],
};

/**
 * Reducer function for architecture state management
 */
function architectureReducer(state: AppState, action: ArchitectureAction): AppState {
  switch (action.type) {
    case 'SELECT_COMPONENT':
      return {
        ...state,
        selectedComponentId: action.payload,
        highlightedRelationships: action.payload
          ? state.relationships
              .filter(r => r.sourceId === action.payload || r.targetId === action.payload)
              .map(r => r.id)
          : [],
      };

    case 'HOVER_COMPONENT':
      return {
        ...state,
        hoveredComponentId: action.payload,
      };

    case 'TOGGLE_LAYER':
      return {
        ...state,
        layerConfigs: state.layerConfigs.map(layer =>
          layer.id === action.payload ? { ...layer, visible: !layer.visible } : layer
        ),
        filters: {
          ...state.filters,
          layers: state.layerConfigs.find(l => l.id === action.payload)?.visible
            ? state.filters.layers.filter(l => l !== action.payload)
            : [...state.filters.layers, action.payload],
        },
      };

    case 'SET_LAYER_VISIBILITY':
      return {
        ...state,
        layerConfigs: state.layerConfigs.map(layer =>
          layer.id === action.payload.layer ? { ...layer, visible: action.payload.visible } : layer
        ),
      };

    case 'SET_FILTER_LAYERS':
      return {
        ...state,
        filters: { ...state.filters, layers: action.payload },
        layerConfigs: state.layerConfigs.map(layer => ({
          ...layer,
          visible: action.payload.includes(layer.id),
        })),
      };

    case 'SET_FILTER_DOMAINS':
      return {
        ...state,
        filters: { ...state.filters, securityDomains: action.payload },
      };

    case 'SET_FILTER_STATUS':
      return {
        ...state,
        filters: { ...state.filters, status: action.payload },
      };

    case 'SET_FILTER_RISK':
      return {
        ...state,
        filters: { ...state.filters, riskLevels: action.payload },
      };

    case 'SET_FILTER_COMPLIANCE':
      return {
        ...state,
        filters: { ...state.filters, complianceFrameworks: action.payload },
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        filters: { ...state.filters, searchQuery: action.payload },
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialFilters,
        layerConfigs: state.layerConfigs.map(layer => ({ ...layer, visible: true })),
      };

    case 'SET_VIEW_MODE':
      return {
        ...state,
        viewMode: action.payload,
      };

    case 'TOGGLE_RELATIONSHIPS':
      return {
        ...state,
        showRelationships: !state.showRelationships,
      };

    case 'HIGHLIGHT_RELATIONSHIPS':
      return {
        ...state,
        highlightedRelationships: action.payload,
      };

    case 'LOAD_CONFIG':
      return {
        ...state,
        components: action.payload.components,
        relationships: action.payload.relationships,
        layerConfigs: action.payload.layers,
      };

    default:
      return state;
  }
}

/**
 * Context value interface
 */
interface ArchitectureContextValue {
  state: AppState;

  // Component actions
  selectComponent: (id: string | null) => void;
  hoverComponent: (id: string | null) => void;

  // Layer actions
  toggleLayer: (layer: TOGAFLayer) => void;
  setLayerVisibility: (layer: TOGAFLayer, visible: boolean) => void;

  // Filter actions
  setFilterLayers: (layers: TOGAFLayer[]) => void;
  setFilterDomains: (domains: SecurityDomain[]) => void;
  setFilterStatus: (status: ComponentStatus[]) => void;
  setFilterRisk: (risks: RiskLevel[]) => void;
  setFilterCompliance: (frameworks: ComplianceFramework[]) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;

  // View actions
  setViewMode: (mode: 'diagram' | 'list' | 'matrix') => void;
  toggleRelationships: () => void;
  highlightRelationships: (ids: string[]) => void;

  // Utility functions
  getFilteredComponents: () => IAMComponent[];
  getFilteredRelationships: () => Relationship[];
  getComponentById: (id: string) => IAMComponent | undefined;
  getRelationshipsForComponent: (id: string) => Relationship[];
  getConnectedComponents: (id: string) => IAMComponent[];
}

/**
 * Create the context
 */
const ArchitectureContext = createContext<ArchitectureContextValue | null>(null);

/**
 * Provider component
 */
export function ArchitectureProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(architectureReducer, initialState);

  // Component actions
  const selectComponent = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_COMPONENT', payload: id });
  }, []);

  const hoverComponent = useCallback((id: string | null) => {
    dispatch({ type: 'HOVER_COMPONENT', payload: id });
  }, []);

  // Layer actions
  const toggleLayer = useCallback((layer: TOGAFLayer) => {
    dispatch({ type: 'TOGGLE_LAYER', payload: layer });
  }, []);

  const setLayerVisibility = useCallback((layer: TOGAFLayer, visible: boolean) => {
    dispatch({ type: 'SET_LAYER_VISIBILITY', payload: { layer, visible } });
  }, []);

  // Filter actions
  const setFilterLayers = useCallback((layers: TOGAFLayer[]) => {
    dispatch({ type: 'SET_FILTER_LAYERS', payload: layers });
  }, []);

  const setFilterDomains = useCallback((domains: SecurityDomain[]) => {
    dispatch({ type: 'SET_FILTER_DOMAINS', payload: domains });
  }, []);

  const setFilterStatus = useCallback((status: ComponentStatus[]) => {
    dispatch({ type: 'SET_FILTER_STATUS', payload: status });
  }, []);

  const setFilterRisk = useCallback((risks: RiskLevel[]) => {
    dispatch({ type: 'SET_FILTER_RISK', payload: risks });
  }, []);

  const setFilterCompliance = useCallback((frameworks: ComplianceFramework[]) => {
    dispatch({ type: 'SET_FILTER_COMPLIANCE', payload: frameworks });
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  // View actions
  const setViewMode = useCallback((mode: 'diagram' | 'list' | 'matrix') => {
    dispatch({ type: 'SET_VIEW_MODE', payload: mode });
  }, []);

  const toggleRelationships = useCallback(() => {
    dispatch({ type: 'TOGGLE_RELATIONSHIPS' });
  }, []);

  const highlightRelationships = useCallback((ids: string[]) => {
    dispatch({ type: 'HIGHLIGHT_RELATIONSHIPS', payload: ids });
  }, []);

  // Utility functions
  const getFilteredComponents = useCallback(() => {
    const { layers, securityDomains, status, riskLevels, searchQuery, complianceFrameworks } = state.filters;

    return state.components.filter(component => {
      // Layer filter
      if (!layers.includes(component.layer)) return false;

      // Security domain filter
      if (!securityDomains.includes(component.securityDomain)) return false;

      // Status filter
      if (!status.includes(component.status)) return false;

      // Risk level filter
      if (component.riskLevel && !riskLevels.includes(component.riskLevel)) return false;

      // Compliance framework filter
      if (complianceFrameworks.length > 0) {
        const componentFrameworks = component.compliance?.map(c => c.framework) || [];
        if (!complianceFrameworks.some(f => componentFrameworks.includes(f))) return false;
      }

      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchFields = [
          component.name,
          component.description,
          ...(component.capabilities || []),
          ...(component.tags || []),
        ].join(' ').toLowerCase();

        if (!searchFields.includes(query)) return false;
      }

      return true;
    });
  }, [state.components, state.filters]);

  const getFilteredRelationships = useCallback(() => {
    const filteredComponentIds = new Set(getFilteredComponents().map(c => c.id));

    return state.relationships.filter(rel =>
      filteredComponentIds.has(rel.sourceId) && filteredComponentIds.has(rel.targetId)
    );
  }, [state.relationships, getFilteredComponents]);

  const getComponentById = useCallback((id: string) => {
    return state.components.find(c => c.id === id);
  }, [state.components]);

  const getRelationshipsForComponent = useCallback((id: string) => {
    return state.relationships.filter(r => r.sourceId === id || r.targetId === id);
  }, [state.relationships]);

  const getConnectedComponents = useCallback((id: string) => {
    const relationships = getRelationshipsForComponent(id);
    const connectedIds = new Set<string>();

    relationships.forEach(rel => {
      if (rel.sourceId === id) connectedIds.add(rel.targetId);
      if (rel.targetId === id) connectedIds.add(rel.sourceId);
    });

    return state.components.filter(c => connectedIds.has(c.id));
  }, [state.components, getRelationshipsForComponent]);

  const value: ArchitectureContextValue = {
    state,
    selectComponent,
    hoverComponent,
    toggleLayer,
    setLayerVisibility,
    setFilterLayers,
    setFilterDomains,
    setFilterStatus,
    setFilterRisk,
    setFilterCompliance,
    setSearchQuery,
    resetFilters,
    setViewMode,
    toggleRelationships,
    highlightRelationships,
    getFilteredComponents,
    getFilteredRelationships,
    getComponentById,
    getRelationshipsForComponent,
    getConnectedComponents,
  };

  return (
    <ArchitectureContext.Provider value={value}>
      {children}
    </ArchitectureContext.Provider>
  );
}

/**
 * Custom hook to use the architecture context
 */
export function useArchitecture() {
  const context = useContext(ArchitectureContext);
  if (!context) {
    throw new Error('useArchitecture must be used within an ArchitectureProvider');
  }
  return context;
}

export default ArchitectureContext;
