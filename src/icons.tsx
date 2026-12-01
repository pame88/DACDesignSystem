import {
  Accessibility20Regular, Add20Regular, Add12Regular, Apps20Regular, ArrowLeft20Regular, ArrowReset20Regular,
  ArrowRight20Regular, ArrowUpRight20Regular, ArrowClockwise20Regular, Checkmark20Regular,
  CheckmarkCircle20Filled, CheckmarkCircle24Filled, ChevronDown20Regular, ChevronRight16Regular,
  Circle20Regular, Color20Regular, Delete20Regular, Dismiss20Regular, Dismiss16Regular, Dismiss12Regular, DismissCircle16Filled, Edit20Regular, MoreHorizontal20Regular,
  Grid20Regular, Home20Regular, Info20Regular, Info16Filled,
  LayoutColumnTwo20Regular, LineHorizontal120Regular,
  Navigation20Regular, Open20Regular, Search20Regular, Settings20Regular,
  Organization20Regular, Library20Regular, GlobeSurface20Regular, MoneySettings20Regular,
  Table20Regular, TextFont20Regular, TextField20Regular, Window20Regular,
} from '@fluentui/react-icons'

const icons = {
  accessibility: Accessibility20Regular, add: Add20Regular, apps: Apps20Regular,
  'filter-add': Add12Regular, 'filter-dismiss': Dismiss16Regular, reset: ArrowReset20Regular,
  back: ArrowLeft20Regular, next: ArrowRight20Regular, arrow: ArrowUpRight20Regular,
  check: Checkmark20Regular, success: CheckmarkCircle20Filled, down: ChevronDown20Regular,
  'table-success': CheckmarkCircle24Filled,
  'notification-error': DismissCircle16Filled, 'notification-info': Info16Filled,
  chevron: ChevronRight16Regular, circle: Circle20Regular, colors: Color20Regular,
  delete: Delete20Regular, dismiss: Dismiss20Regular, 'dismiss-small': Dismiss12Regular,
  edit: Edit20Regular, more: MoreHorizontal20Regular,
  overview: Home20Regular, foundations: Grid20Regular, info: Info20Regular,
  'main-template': LayoutColumnTwo20Regular, 'global-header': LineHorizontal120Regular,
  menu: Navigation20Regular, navigation: Navigation20Regular, open: Open20Regular, refresh: ArrowClockwise20Regular,
  organization: Organization20Regular, library: Library20Regular, environments: GlobeSurface20Regular, billing: MoneySettings20Regular,
  search: Search20Regular, settings: Settings20Regular, table: Table20Regular,
  typography: TextFont20Regular, fields: TextField20Regular, dialog: Window20Regular,
  toast: Window20Regular, drawer: LayoutColumnTwo20Regular, picker: TextField20Regular, 'page-header': TextFont20Regular,
}

export function Icon({ name, className }: { name: keyof typeof icons; className?: string }) {
  const Component = icons[name]
  return <Component aria-hidden="true" className={className} />
}
