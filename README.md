# IAM-TOGAF Architecture Visualization

A comprehensive React application that visualizes IAM (Identity and Access Management) architecture using the TOGAF (The Open Group Architecture Framework) methodology.

## Overview

This application provides enterprise architects with an interactive tool to visualize, communicate, and analyze IAM architectures within the TOGAF framework. It maps IAM and cybersecurity components across all four TOGAF architecture layers:

- **Business Architecture**: IAM business processes, capabilities, and organizational structures
- **Application Architecture**: IAM applications, services, and their interactions
- **Data Architecture**: Identity data models, flows, and storage systems
- **Technology Architecture**: Infrastructure, platforms, and technology standards

## Features

### Interactive Architecture Diagrams
- **SVG-based visualization** with smooth animations and transitions
- **Pan and zoom** functionality for navigation
- **Click interactions** to reveal detailed component information
- **Relationship lines** showing dependencies and data flows between components

### Multiple View Modes
- **Diagram View**: Visual architecture diagram with component nodes and relationships
- **List View**: Searchable, sortable list of components grouped by layer
- **Matrix View**: Cross-reference matrix of layers vs. security domains

### Comprehensive Filtering
- Filter by **TOGAF layers** (Business, Application, Data, Technology)
- Filter by **security domains** (Identity, Authentication, Authorization, Governance, Monitoring, Infrastructure)
- Filter by **component status** (Active, Planned, Deprecated, Inactive)
- Filter by **risk level** (Critical, High, Medium, Low)
- Filter by **compliance frameworks** (SOC2, ISO27001, NIST, GDPR, HIPAA, PCI-DSS, FedRAMP)
- **Full-text search** across component names, descriptions, and capabilities

### Detailed Component Information
- Component capabilities and responsibilities
- Technical specifications (protocols, encryption, availability)
- Compliance mappings with control references
- Relationship navigation to connected components
- Layer-specific details (business KPIs, application APIs, data classification, etc.)

### IAM Components Included
- Identity providers and authentication systems
- Authorization and access control mechanisms
- Directory services (LDAP, Active Directory)
- Single Sign-On (SSO) solutions
- Multi-Factor Authentication (MFA) systems
- Privileged Access Management (PAM)
- Identity governance and administration
- Security monitoring and audit systems (SIEM)
- API security gateways
- Certificate management systems

## Installation

```bash
# Clone the repository or navigate to the project directory
cd iam-togaf-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
# Create a production build
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
iam-togaf-app/
├── src/
│   ├── components/
│   │   ├── common/           # Reusable UI components (icons, badges)
│   │   ├── diagrams/         # SVG diagram components
│   │   │   ├── ArchitectureDiagram.tsx
│   │   │   ├── ArchitectureNode.tsx
│   │   │   ├── RelationshipLine.tsx
│   │   │   └── LayerSection.tsx
│   │   ├── layers/           # Layer toggle and filter components
│   │   │   ├── LayerToggle.tsx
│   │   │   ├── FilterPanel.tsx
│   │   │   └── ViewModeToggle.tsx
│   │   ├── layout/           # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MainContent.tsx
│   │   │   └── ComponentListView.tsx
│   │   └── panels/           # Detail panels
│   │       └── ComponentDetailPanel.tsx
│   ├── config/
│   │   └── iamArchitecture.ts    # Sample IAM architecture configuration
│   ├── context/
│   │   └── ArchitectureContext.tsx  # State management
│   ├── types/
│   │   └── architecture.ts       # TypeScript type definitions
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── package.json
└── README.md
```

## Configuration

### Customizing the Architecture

The IAM architecture is defined in `src/config/iamArchitecture.ts`. You can customize:

1. **Layer configurations**: Colors, names, and visibility defaults
2. **Components**: Add, modify, or remove IAM components
3. **Relationships**: Define connections between components

### Component Structure

Each component follows this structure:

```typescript
{
  id: string;                    // Unique identifier
  name: string;                  // Display name
  description: string;           // Detailed description
  layer: TOGAFLayer;            // 'business' | 'application' | 'data' | 'technology'
  securityDomain: SecurityDomain; // Security function category
  status: ComponentStatus;       // 'active' | 'planned' | 'deprecated' | 'inactive'
  position: { x: number, y: number }; // Diagram position
  dimensions: { width: number, height: number }; // Component size
  capabilities?: string[];       // List of capabilities
  compliance?: ComplianceMapping[]; // Compliance framework mappings
  riskLevel?: RiskLevel;        // 'critical' | 'high' | 'medium' | 'low'
  technicalSpec?: TechnicalSpec; // Technical specifications
}
```

### Adding New Components

```typescript
// Example: Adding a new application component
const newComponent: ApplicationComponent = {
  id: 'app-custom-idp',
  name: 'Custom Identity Provider',
  description: 'Organization-specific identity provider',
  layer: 'application',
  securityDomain: 'identity',
  status: 'active',
  position: { x: 100, y: 100 },
  dimensions: { width: 180, height: 80 },
  applicationType: 'service',
  deploymentModel: 'cloud',
  apis: ['SAML 2.0', 'OIDC'],
  capabilities: ['SSO', 'Federation', 'MFA integration'],
  compliance: [
    { framework: 'SOC2', controls: ['CC6.1'], status: 'compliant' }
  ],
  riskLevel: 'high',
};
```

### Defining Relationships

```typescript
const relationship: Relationship = {
  id: 'rel-custom',
  sourceId: 'app-identity-provider',
  targetId: 'app-directory-service',
  type: 'authenticates_with',
  label: 'Validates credentials',
  description: 'IdP validates user credentials against directory',
  dataFlow: ['Authentication request', 'User attributes'],
};
```

## Technology Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Context API** for state management
- **SVG** for scalable diagram rendering
- **CSS-in-JS** inline styles for component styling

## Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Focus indicators for all controls
- Reduced motion support
- High contrast mode compatibility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## Architectural Decisions

### Why TOGAF?
TOGAF provides a standardized framework for enterprise architecture that is widely adopted and understood. Using its four-layer model (Business, Application, Data, Technology) allows for clear separation of concerns and comprehensive coverage of architectural aspects.

### Why SVG for Diagrams?
SVG provides:
- Infinite scalability without quality loss
- Native browser support without additional libraries
- Easy manipulation with JavaScript/React
- Excellent performance for this complexity level
- Accessibility through proper ARIA attributes

### State Management
The Context API is used instead of Redux because:
- The application state is relatively simple
- No need for middleware or complex async operations
- Reduces bundle size and complexity
- Provides adequate performance for this use case

## Future Enhancements

- Export diagrams to PNG/PDF
- Import/export architecture configurations (JSON)
- Collaboration features
- Version history and comparison
- Integration with enterprise architecture tools (Archi, Sparx EA)
- Additional diagram types (sequence, deployment)
- Customizable themes and color schemes
