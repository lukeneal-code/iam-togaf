// Core TOGAF Architecture Types for IAM Visualization

/**
 * TOGAF Architecture Layer Types
 * Represents the four core layers of the TOGAF Architecture Development Method (ADM)
 */
export type TOGAFLayer = 'business' | 'application' | 'data' | 'technology';

/**
 * Security Domain Categories
 * Groups IAM components by their primary security function
 */
export type SecurityDomain =
  | 'identity'
  | 'authentication'
  | 'authorization'
  | 'governance'
  | 'monitoring'
  | 'infrastructure';

/**
 * Component Status for visualization
 */
export type ComponentStatus = 'active' | 'planned' | 'deprecated' | 'inactive';

/**
 * Risk Level Classification
 */
export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';

/**
 * Compliance Framework References
 */
export type ComplianceFramework =
  | 'SOC2'
  | 'ISO27001'
  | 'NIST'
  | 'GDPR'
  | 'HIPAA'
  | 'PCI-DSS'
  | 'FedRAMP';

/**
 * Relationship Type between components
 */
export type RelationshipType =
  | 'depends_on'
  | 'provides_data_to'
  | 'authenticates_with'
  | 'authorizes_through'
  | 'monitors'
  | 'integrates_with'
  | 'stores_in';

/**
 * Position coordinates for diagram rendering
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * Dimensions for component rendering
 */
export interface Dimensions {
  width: number;
  height: number;
}

/**
 * Relationship between two architecture components
 */
export interface Relationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  label?: string;
  description?: string;
  dataFlow?: string[];
  bidirectional?: boolean;
}

/**
 * Compliance mapping for a component
 */
export interface ComplianceMapping {
  framework: ComplianceFramework;
  controls: string[];
  status: 'compliant' | 'partial' | 'non-compliant' | 'not-applicable';
}

/**
 * Technical specification for a component
 */
export interface TechnicalSpec {
  protocol?: string[];
  ports?: number[];
  encryption?: string;
  availability?: string;
  scalability?: string;
  vendor?: string;
  version?: string;
}

/**
 * Base Architecture Component
 * Core data structure for all IAM components across TOGAF layers
 */
export interface ArchitectureComponent {
  id: string;
  name: string;
  description: string;
  layer: TOGAFLayer;
  securityDomain: SecurityDomain;
  status: ComponentStatus;

  // Visual properties
  position: Position;
  dimensions: Dimensions;
  icon?: string;
  color?: string;

  // Detailed information
  capabilities?: string[];
  responsibilities?: string[];
  interfaces?: string[];
  compliance?: ComplianceMapping[];
  riskLevel?: RiskLevel;
  technicalSpec?: TechnicalSpec;

  // Metadata
  owner?: string;
  documentation?: string;
  lastUpdated?: string;
  tags?: string[];
}

/**
 * Business Architecture Component Extension
 * Additional properties specific to business layer components
 */
export interface BusinessComponent extends ArchitectureComponent {
  layer: 'business';
  businessProcess?: string;
  stakeholders?: string[];
  businessCapabilities?: string[];
  organizationalUnit?: string;
  kpis?: string[];
}

/**
 * Application Architecture Component Extension
 */
export interface ApplicationComponent extends ArchitectureComponent {
  layer: 'application';
  applicationType: 'web' | 'api' | 'service' | 'integration' | 'portal';
  deploymentModel?: 'cloud' | 'on-premise' | 'hybrid';
  apis?: string[];
  dependencies?: string[];
}

/**
 * Data Architecture Component Extension
 */
export interface DataComponent extends ArchitectureComponent {
  layer: 'data';
  dataType: 'identity' | 'credential' | 'policy' | 'audit' | 'certificate' | 'session';
  dataClassification?: 'public' | 'internal' | 'confidential' | 'restricted';
  retention?: string;
  encryption?: string;
  backupStrategy?: string;
}

/**
 * Technology Architecture Component Extension
 */
export interface TechnologyComponent extends ArchitectureComponent {
  layer: 'technology';
  technologyType: 'platform' | 'infrastructure' | 'network' | 'security' | 'storage';
  environment?: 'production' | 'staging' | 'development';
  highAvailability?: boolean;
  disasterRecovery?: string;
}

/**
 * Union type for all component types
 */
export type IAMComponent =
  | BusinessComponent
  | ApplicationComponent
  | DataComponent
  | TechnologyComponent;

/**
 * Layer Configuration
 */
export interface LayerConfig {
  id: TOGAFLayer;
  name: string;
  description: string;
  color: string;
  backgroundColor: string;
  visible: boolean;
  order: number;
}

/**
 * Filter State for the visualization
 */
export interface FilterState {
  layers: TOGAFLayer[];
  securityDomains: SecurityDomain[];
  status: ComponentStatus[];
  riskLevels: RiskLevel[];
  searchQuery: string;
  complianceFrameworks: ComplianceFramework[];
}

/**
 * Application State
 */
export interface AppState {
  components: IAMComponent[];
  relationships: Relationship[];
  selectedComponentId: string | null;
  hoveredComponentId: string | null;
  filters: FilterState;
  layerConfigs: LayerConfig[];
  viewMode: 'diagram' | 'list' | 'matrix';
  showRelationships: boolean;
  highlightedRelationships: string[];
}

/**
 * Architecture Configuration
 * Root configuration object for the entire IAM architecture
 */
export interface ArchitectureConfig {
  metadata: {
    name: string;
    version: string;
    organization: string;
    lastModified: string;
    author: string;
  };
  layers: LayerConfig[];
  components: IAMComponent[];
  relationships: Relationship[];
}
