export type ComponentId = 'table' | 'filter' | 'dialog' | 'drawer' | 'picker' | 'toast' | 'fields' | 'global-header' | 'navigation' | 'page-header' | 'main-template'

export interface CatalogEntry {
  id: ComponentId
  name: string
  category: 'Components' | 'Foundations'
  description: string
  node: string
  accessibilityNode?: string
}

export const figmaUrl = 'https://www.figma.com/design/9HK1bvrcxNSso8vHFZFhXo/General'
export const catalog: CatalogEntry[] = [
  {
    id: 'global-header', name: 'Global header', category: 'Components', node: '4324-17999',
    description: 'A familiar anchor for product identity and global utilities.',
  },
  {
    id: 'navigation', name: 'Navigation', category: 'Components', node: '6358-568',
    description: 'Connect admin destinations with grouped navigation and a collapsible rail.',
  },
  {
    id: 'page-header', name: 'Page header', category: 'Components', node: '4324-18003',
    description: 'Orient people with a title, description, and page-level action.',
  },
  {
    id: 'table', name: 'Table', category: 'Components', node: '4553-19950',
    description: 'Bring clarity to complex data with consistent, actionable lists.',
    accessibilityNode: '4846-60114',
  },
  {
    id: 'filter', name: 'Filter', category: 'Components', node: '7703-12912',
    description: 'Choose multiple filter values with interactive pills and clear selection summaries.',
  },
  {
    id: 'dialog', name: 'Dialog', category: 'Components', node: '4845-54098',
    description: 'Focus attention on a decision that needs a clear response.',
  },
  {
    id: 'drawer', name: 'Drawer', category: 'Components', node: '8071-14619',
    description: 'Keep focused tasks in a side panel with optional navigation and tabs.',
  },
  {
    id: 'picker', name: 'Picker', category: 'Components', node: '5145-83390',
    description: 'Find and select people or tags with removable selection chips.',
  },
  {
    id: 'toast', name: 'Toast', category: 'Components', node: '4349-22208',
    description: 'Give lightweight feedback without interrupting the workflow.',
  },
  {
    id: 'fields', name: 'Form fields', category: 'Components', node: '4140-7597',
    description: 'Collect information with clear labels and predictable inputs.',
  },
  {
    id: 'main-template', name: 'Main template', category: 'Foundations', node: '4324-17998',
    description: 'Put the pieces together in a consistent admin experience.',
  },
]

export const colorTokens = [
  { name: 'Brand background', value: '#0F6CBD', token: '--dac-brand', role: 'Primary actions' },
  { name: 'Brand foreground link', value: '#115EA3', token: '--dac-link', role: 'Links and navigation' },
  { name: 'Foreground 1', value: '#242424', token: '--dac-text', role: 'Primary text' },
  { name: 'Foreground 3', value: '#616161', token: '--dac-muted', role: 'Supporting text' },
  { name: 'Background 1', value: '#FFFFFF', token: '--dac-surface', role: 'Controls and overlays' },
  { name: 'Background 2', value: '#FAFAFA', token: '--dac-canvas', role: 'Page background' },
  { name: 'Stroke 1', value: '#D1D1D1', token: '--dac-stroke', role: 'Control borders' },
  { name: 'Stroke 2', value: '#E0E0E0', token: '--dac-divider', role: 'Table dividers' },
  { name: 'Success foreground', value: '#0E700E', token: '--dac-success', role: 'Completed states' },
  { name: 'Danger foreground', value: '#B10E1C', token: '--dac-danger', role: 'Required and error states' },
]
