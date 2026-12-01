import { useEffect, useId, useRef, useState } from 'react'
import { Button, Checkbox, DrawerBody, DrawerFooter, DrawerHeader, DrawerHeaderNavigation, InlineDrawer, Input, Label, Menu, MenuItem, MenuItemCheckbox, MenuList, MenuPopover, MenuTrigger, MessageBar, MessageBarBody, MessageBarTitle, PresenceBadge, Radio, RadioGroup, Select, Skeleton, SkeletonItem, Spinner, SplitButton, Tab, TabList, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOption, Tooltip } from '@fluentui/react-components'
import type { ComponentProps } from 'react'
import { GlobalNavButtonIcon, HelpIcon, RingerIcon, SettingsIcon, WaffleIcon } from '@fluentui/react-icons-mdl2'
import { Icon } from './icons'

export function DacButton({ primary = false, className = '', ...props }: ComponentProps<typeof Button> & { primary?: boolean }) {
  return <Button appearance={primary ? 'primary' : 'secondary'} className={`dac-button ${className}`} {...props} />
}

const navigationGroups = [
  { title: 'Solutions', items: [{ label: 'Dragon Copilot', icon: null }] },
  { title: 'Environment configuration', items: [{ label: 'Organization', icon: 'organization' }, { label: 'Library', icon: 'library' }] },
  { title: 'Management', items: [{ label: 'Environments', icon: 'environments' }, { label: 'Billing plans', icon: 'billing' }] },
] as const

export function DacNavigation() {
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState('Home')
  const contentId = useId()
  const renderItem = ({ label, icon }: { label: string; icon: ComponentProps<typeof Icon>['name'] | null }) => {
    const button = <Button key={label} appearance="transparent" className="navigation-item" aria-label={label} aria-current={selected === label ? 'page' : undefined} onClick={() => setSelected(label)}>
      {selected === label && <img className="navigation-selected" src="/assets/navigation-selected.svg" width="4" height="24" alt="" />}
      <span className="navigation-icon">{icon ? <Icon name={icon} /> : <img src="/assets/dragon-copilot.svg" width="12" height="16" alt="" />}</span>
      {!collapsed && <span className="navigation-item-label">{label}</span>}
    </Button>
    return collapsed ? <Tooltip key={label} content={label} relationship="label" positioning="after">{button}</Tooltip> : button
  }
  return <nav className={`dac-navigation ${collapsed ? 'is-collapsed' : ''}`} aria-label="Admin navigation">
    <Button appearance="transparent" className="navigation-toggle" icon={<GlobalNavButtonIcon aria-hidden="true" />} aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'} aria-expanded={!collapsed} aria-controls={contentId} onClick={() => setCollapsed(value => !value)} />
    <div id={contentId}>
      {renderItem({ label: 'Home', icon: 'overview' })}
      {navigationGroups.map(group => <section key={group.title} aria-label={group.title}>
        <div className="navigation-divider" aria-hidden="true" />
        {!collapsed && <h3 className="navigation-section-title">{group.title}</h3>}
        {group.items.map(renderItem)}
      </section>)}
    </div>
  </nav>
}

export type NotificationType = 'success' | 'error' | 'informational'

const notificationContent = {
  success: { title: 'Success message', description: 'Details about successful completion.' },
  error: { title: 'Error message', description: 'Details about the error.' },
  informational: { title: 'Informational message', description: 'Details about this notification.' },
}

export function DacToast({ type = 'success', onDismiss }: { type?: NotificationType; onDismiss?: () => void }) {
  const content = notificationContent[type]
  return <div className={`dac-toast toast-${type}`} role={type === 'error' ? 'alert' : 'status'}>
    {type === 'success' ? <img src="/assets/success.svg" width="16" height="16" alt="" /> : <Icon name={type === 'error' ? 'notification-error' : 'notification-info'} className="toast-status-icon" />}
    <div><strong>{content.title}</strong><p>{content.description}</p></div>
    {onDismiss && <Button appearance="transparent" className="toast-dismiss" icon={<Icon name="dismiss" />} aria-label="Dismiss notification" onClick={onDismiss} />}
  </div>
}

function DialogContents({ extraConfirm, id, live = false, onConfirm, onCancel, cancelRef }: {
  extraConfirm: boolean
  id: string
  live?: boolean
  onConfirm: () => void
  onCancel: () => void
  cancelRef?: ComponentProps<typeof Button>['ref']
}) {
  const [phrase, setPhrase] = useState('')
  const confirmed = !extraConfirm || phrase === '{CONFIRM PHRASE}'
  return <>
    <h3 id={`${id}-title`}>{'{Description of action/consequence}'}</h3>
    <div className={`dialog-body ${extraConfirm ? '' : 'dialog-body-basic'}`}>
      <div id={`${id}-description`}>
        <p>{'Are you sure you want to {description of action}?'}</p>
        {extraConfirm && <p className="dialog-warning">{'This action cannot be undone. If you are sure you want to {description of action} type \u201c{CONFIRM PHRASE}\u201d below and click {BUTTON LABEL}.'}</p>}
      </div>
      {extraConfirm && <Input className="dialog-confirm-input" input={{ form: `${id}-confirm` }} aria-label="Confirm phrase" aria-describedby={`${id}-description`} value={phrase} onChange={(_, data) => setPhrase(data.value)} autoFocus />}
    </div>
    <form id={`${id}-confirm`} method={live ? 'dialog' : undefined} className="dialog-actions" onSubmit={event => {
      if (!live || !confirmed) event.preventDefault()
      if (confirmed) onConfirm()
    }}>
      <DacButton type="submit" primary disabled={!confirmed}>{extraConfirm ? 'OK' : '{response to header}'}</DacButton>
      <DacButton type="button" ref={cancelRef} onClick={onCancel}>Cancel</DacButton>
    </form>
  </>
}

export function DacDialog({ extraConfirm = false }: { extraConfirm?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const cancelButton = useRef<HTMLButtonElement>(null)
  const id = useId()
  const [result, setResult] = useState('')
  const [openCount, setOpenCount] = useState(0)
  function openDialog() {
    setResult('')
    if (extraConfirm) setOpenCount(count => count + 1)
    dialog.current?.showModal()
    if (!extraConfirm) cancelButton.current?.focus()
  }
  return <div className="demo-stack">
    <div className="dialog-example" aria-label="Static dialog example">
      <DialogContents extraConfirm={extraConfirm} id={`${id}-preview`} onConfirm={openDialog} onCancel={openDialog} />
    </div>
    <DacButton onClick={openDialog}>Open live dialog</DacButton>
    <span role="status">{result}</span>
    <dialog ref={dialog} className="dialog-example live-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
      <DialogContents key={openCount} extraConfirm={extraConfirm} id={id} live cancelRef={cancelButton} onConfirm={() => setResult('Action confirmed in this demo.')} onCancel={() => {
        setResult('Action canceled in this demo.')
        dialog.current?.close()
      }} />
    </dialog>
  </div>
}

export type PickerType = 'people' | 'tags'

export function DacPicker({ type = 'people' }: { type?: PickerType }) {
  const id = useId()
  const [selected, setSelected] = useState<string[]>(['0'])
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const options = Array.from({ length: 7 }, (_, index) => ({
    value: String(index),
    label: type === 'people' ? 'Firstname Lastname' : 'Tag',
  }))
  const visible = options.filter(option => !selected.includes(option.value) && option.label.toLowerCase().includes(query.toLowerCase()))
  return <div className="dac-picker">
    <div className="form-label"><Label htmlFor={`${id}-input`}>Label</Label><Tooltip content={type === 'people' ? 'Select one or more people.' : 'Select one or more tags.'} relationship="description"><Button className="field-info" appearance="transparent" icon={<img src="/assets/info.svg" width="16" height="16" alt="" />} aria-label="About this picker" /></Tooltip></div>
    <TagPicker defaultOpen inline selectedOptions={selected} onOptionSelect={(_, data) => {
      setSelected(data.selectedOptions)
      setQuery('')
      setNotice(`${data.selectedOptions.length} ${type} selected.`)
    }}>
      <TagPickerControl className="picker-control">
        <TagPickerGroup aria-label={`Selected ${type}`}>
          {options.filter(option => selected.includes(option.value)).map(option => <Tag key={option.value} value={option.value} shape="circular" className="picker-tag" dismissIcon={{ children: <Icon name="dismiss-small" />, 'aria-label': `Remove ${option.label}` }} media={type === 'people' ? <span className="picker-avatar"><img src="/assets/picker-person-16.png" width="16" height="16" alt="" /><PresenceBadge size="tiny" status="available" /></span> : undefined}>{option.label}</Tag>)}
        </TagPickerGroup>
        <TagPickerInput id={`${id}-input`} className="picker-input" aria-label={type === 'people' ? 'Pick people' : 'Pick tags'} value={query} onChange={event => setQuery(event.target.value)} autoFocus />
      </TagPickerControl>
      <TagPickerList className="picker-list">
        {visible.length ? visible.map(option => <TagPickerOption className="picker-option" key={option.value} value={option.value} text={option.label} media={type === 'people' ? <img src="/assets/picker-person-24.png" width="24" height="24" alt="" /> : undefined}>{option.label}</TagPickerOption>) : <div className="picker-empty" role="status">No {type} found.</div>}
      </TagPickerList>
    </TagPicker>
    <span role="status" className="visually-hidden">{notice}</span>
  </div>
}

export type DrawerFooterState = 'disabled' | 'enabled' | 'processing'

const drawerTabs = ['First tab', 'Second tab', 'Third tab', 'Fourth tab']

export function DacDrawer({ nav = false, footerState = 'enabled', tabs = false }: {
  nav?: boolean
  footerState?: DrawerFooterState
  tabs?: boolean
}) {
  const [open, setOpen] = useState(true)
  const [selectedTab, setSelectedTab] = useState(0)
  const [notice, setNotice] = useState('')
  const reopenButton = useRef<HTMLButtonElement>(null)
  const id = useId()
  const processing = footerState === 'processing'
  useEffect(() => {
    if (!open) reopenButton.current?.focus()
  }, [open])
  function closeDrawer() {
    setOpen(false)
    setNotice('Drawer closed.')
  }
  const closeButton = <Button appearance="subtle" icon={<Icon name="dismiss" />} aria-label="Close drawer" onClick={closeDrawer} />
  return <div className="drawer-demo">
    {!open && <DacButton className="drawer-reopen" ref={reopenButton} onClick={() => { setOpen(true); setNotice('Drawer opened.') }}>Open drawer</DacButton>}
    {open && <InlineDrawer open position="end" size="medium" className="dac-drawer" aria-labelledby={`${id}-title`}>
      <DrawerHeader className={`dac-drawer-header ${nav ? 'with-nav' : ''}`}>
        {nav ? <>
          <DrawerHeaderNavigation className="dac-drawer-nav" aria-label="Drawer navigation">
            <Button appearance="subtle" icon={<Icon name="back" />} aria-label="Back" onClick={() => {
              setSelectedTab(value => Math.max(0, value - 1))
              setNotice('Previous drawer view selected.')
            }} />
            <div><Button appearance="subtle" icon={<Icon name="refresh" />} aria-label="Refresh" onClick={() => {
              setSelectedTab(0)
              setNotice('Drawer refreshed.')
            }} />{closeButton}</div>
          </DrawerHeaderNavigation>
          <h3 id={`${id}-title`}>Title</h3>
        </> : <div className="dac-drawer-title"><h3 id={`${id}-title`}>Title</h3>{closeButton}</div>}
      </DrawerHeader>
      <DrawerBody className="dac-drawer-body">
        {tabs && <TabList aria-label="Drawer tabs" selectedValue={selectedTab} onTabSelect={(_, data) => {
          if (typeof data.value === 'number') setSelectedTab(data.value)
        }}>{drawerTabs.map((label, index) => <Tab id={`${id}-tab-${index}`} key={label} value={index} aria-controls={`${id}-panel`}>{label}</Tab>)}</TabList>}
        <div id={`${id}-panel`} className="drawer-placeholder" role={tabs ? 'tabpanel' : undefined} aria-labelledby={tabs ? `${id}-tab-${selectedTab}` : undefined}>
          SWAP WITH CONTENT COMPONENT
        </div>
      </DrawerBody>
      <DrawerFooter className="dac-drawer-footer" aria-busy={processing}>
        {processing
          ? <DacButton primary aria-disabled="true" className="drawer-processing" icon={<Spinner as="span" size="tiny" appearance="inverted" aria-hidden="true" />}>Action verb...</DacButton>
          : <><DacButton primary disabled={footerState === 'disabled'} onClick={() => setNotice('Primary action completed in this demo.')}>{nav ? 'Primary button' : 'Primary'}</DacButton><DacButton onClick={closeDrawer}>Cancel</DacButton></>}
      </DrawerFooter>
    </InlineDrawer>}
    <span role="status" className="visually-hidden">{processing && open ? 'Processing drawer action.' : notice}</span>
  </div>
}

type DemoRow = { id: number; name: string; type: string; owner: string }
const initialRows: DemoRow[] = [
  { id: 1, name: 'Clinical operations', type: 'Security group', owner: 'Alex Morgan' },
  { id: 2, name: 'Care team', type: 'Microsoft 365', owner: 'Jamie Chen' },
  { id: 3, name: 'Administration', type: 'Security group', owner: 'Taylor Reed' },
]

export type RowSelectionMode = 'none' | 'single' | 'multi'

export function DacFilter() {
  const [values, setValues] = useState<string[][]>([['Value'], ['Value', 'Second value'], [], []])
  const [notice, setNotice] = useState('')
  function updateFilter(index: number, selectedValues: string[]) {
    setValues(current => current.map((value, position) => position === index ? selectedValues : value))
    setNotice(selectedValues.length ? `Filter ${index + 1}: ${selectedValues.length} demo value(s) selected.` : `Filter ${index + 1} cleared.`)
  }
  return <div className="filter-row" role="group" aria-label="Filters">
    <span>Filters:</span>
    {values.map((selectedValues, index) => <div className={`filter-pill ${selectedValues.length ? 'is-active' : ''}`} key={index}>
      <Menu persistOnItemClick checkedValues={{ values: selectedValues }} onCheckedValueChange={(_, data) => updateFilter(index, data.checkedItems)}>
        <MenuTrigger disableButtonEnhancement><Button size="small" appearance="transparent" aria-label={`Filter ${index + 1}${selectedValues.length ? `: ${selectedValues[0]}${selectedValues.length > 1 ? ` (+${selectedValues.length - 1})` : ''}` : ''}`}>
        {selectedValues.length ? <>Filter: <strong>{selectedValues[0]}{selectedValues.length > 1 ? ` (+${selectedValues.length - 1})` : ''}</strong></> : 'Filter'}
      </Button></MenuTrigger><MenuPopover><MenuList aria-label={`Filter ${index + 1} values`}>
        {['Value', 'Second value', 'Third value'].map(value => <MenuItemCheckbox key={value} name="values" value={value}>{value}</MenuItemCheckbox>)}
        <MenuItem onClick={() => updateFilter(index, [])}>Clear filter</MenuItem>
      </MenuList></MenuPopover></Menu>
      {selectedValues.length > 0 && index !== 0 && <Button size="small" appearance="transparent" className="filter-dismiss" icon={<Icon name="filter-dismiss" />} aria-label={`Clear filter ${index + 1}`} onClick={() => updateFilter(index, [])} />}
    </div>)}
    <Button size="small" appearance="transparent" className="filter-add" icon={<Icon name="filter-add" />} onClick={() => {
      setValues(current => [...current, []])
      setNotice('A demo filter was added.')
    }}>Add filter</Button>
    <Button size="small" appearance="transparent" className="filter-reset" icon={<Icon name="reset" />} onClick={() => {
      setValues([[], [], [], []])
      setNotice('All demo filters reset.')
    }}>Reset all</Button>
    <span className="visually-hidden" role="status">{notice}</span>
  </div>
}

export function DacTable({ selectionMode = 'multi', compact = false, loadingProgress }: { selectionMode?: RowSelectionMode; compact?: boolean; loadingProgress?: number }) {
  const [rows, setRows] = useState(initialRows)
  const [selected, setSelected] = useState<number[]>([])
  const [previousSelectionMode, setPreviousSelectionMode] = useState(selectionMode)
  const selectionName = useId()
  const searchInput = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'ascending' | 'descending' | undefined>()
  const [notice, setNotice] = useState('')
  const loading = loadingProgress !== undefined && loadingProgress < initialRows.length
  const headerLoading = loadingProgress === -1
  function skeletonCell() {
    return <Skeleton as="span" role="presentation" aria-hidden="true" className="table-skeleton"><SkeletonItem /></Skeleton>
  }
  if (previousSelectionMode !== selectionMode) {
    setPreviousSelectionMode(selectionMode)
    setSelected([])
  }
  const visible = rows.filter(row => `${row.name} ${row.type} ${row.owner}`.toLowerCase().includes(query.toLowerCase()))
  if (sort) visible.sort((a, b) => sort === 'ascending' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
  const selectable = selectionMode !== 'none'
  const activeSelection = !selectable ? [] : selectionMode === 'single' ? selected.slice(0, 1) : selected
  function addRow() {
    const id = Math.max(0, ...rows.map(row => row.id)) + 1
    setRows([...rows, { id, name: `New group ${id}`, type: 'Security group', owner: 'You' }])
    setNotice('A new demo group was added.')
  }
  return <div className={`dac-data ${compact ? 'compact' : ''}`}>
    <div className="command-bar">
      <Button appearance="transparent" icon={<Icon name="add" />} disabled={loading} onClick={addRow}>Add</Button>
      <Button appearance="transparent" icon={<Icon name="delete" />} disabled={loading || !activeSelection.length} onClick={() => {
        setRows(rows.filter(row => !activeSelection.includes(row.id)))
        setNotice(`${activeSelection.length} demo group(s) deleted.`)
        setSelected([])
      }}>Delete</Button>
      <div className="table-counts">
        {activeSelection.length > 0 && <div className="selection-count"><span>{activeSelection.length} selected</span><Button className="clear-selection" appearance="transparent" icon={<Icon name="dismiss" />} aria-label="Clear selection" onClick={() => {
          setSelected([])
          setNotice('Selection cleared.')
          searchInput.current?.focus()
        }} /></div>}
        <span className="item-count">{visible.length} items</span>
      </div>
      <Input className="table-search" input={{ ref: searchInput }} disabled={loading} contentBefore={<img src="/assets/search.svg" width="20" height="20" alt="" />} aria-label="Search table" placeholder="Search" value={query} onChange={(_, data) => setQuery(data.value)} />
    </div>
    <div className="table-content"><div className="table-overflow">
      <table aria-busy={loading}>
        <thead><tr>
          {selectable && <th className="check-cell">
            {headerLoading ? skeletonCell() : selectionMode === 'multi' && <Checkbox disabled={loading} aria-label="Select all visible rows" checked={visible.length > 0 && visible.every(row => selected.includes(row.id)) ? true : visible.some(row => selected.includes(row.id)) ? 'mixed' : false} onChange={(_, data) => setSelected(data.checked === true ? [...new Set([...selected, ...visible.map(row => row.id)])] : selected.filter(id => !visible.some(row => row.id === id)))} />}
          </th>}
          <th aria-sort={sort ?? 'none'} aria-label={headerLoading ? 'Name' : undefined}>{headerLoading ? skeletonCell() : <button className="sort-button" disabled={loading} onClick={() => setSort(sort === 'ascending' ? 'descending' : 'ascending')}>Name <img src="/assets/sort.svg" width="16" height="15" className={sort === 'descending' ? 'descending' : ''} alt="" /></button>}</th>
          {['Type', 'Owner', 'Status', 'Details'].map(title => <th key={title} aria-label={headerLoading ? title : undefined}>{headerLoading ? skeletonCell() : title}</th>)}
        </tr></thead>
        <tbody>{visible.map((row, index) => loading && index >= (loadingProgress ?? 0) ? <tr key={row.id} aria-hidden="true" className="loading-row">
          {selectable && <td className="check-cell">{skeletonCell()}</td>}
          {['name', 'type', 'owner', 'status', 'details'].map(column => <td key={column}>{skeletonCell()}</td>)}
        </tr> : <tr key={row.id} className={activeSelection.includes(row.id) ? 'selected-row' : ''}>
          {selectable && <td className="check-cell">{selectionMode === 'single'
            ? <Radio disabled={loading} name={selectionName} aria-label={`Select ${row.name}`} checked={activeSelection.includes(row.id)} onChange={() => setSelected([row.id])} />
            : <Checkbox disabled={loading} aria-label={`Select ${row.name}`} checked={selected.includes(row.id)} onChange={(_, data) => setSelected(data.checked === true ? [...selected, row.id] : selected.filter(id => id !== row.id))} />}</td>}
          <td>{row.name}</td><td>{row.type}</td><td>{row.owner}</td>
          <td><span className="status-cell"><Icon name="table-success" />Complete</span></td>
          <td><button className="text-link" disabled={loading} onClick={() => setNotice(`${row.name}: ${row.type}, owned by ${row.owner}.`)}>View</button></td>
        </tr>)}</tbody>
      </table>
    </div>
    {!visible.length && <div className="table-empty">
      <div><strong>No items</strong><p>Add a item to see it appear here.</p></div>
      <DacButton primary onClick={() => { setQuery(''); addRow() }}>Add item</DacButton>
    </div>}</div>
    <div className="table-announcement" role="status"><span className={notice ? undefined : 'visually-hidden'}>{loading ? `Loading table. ${Math.max(0, loadingProgress ?? 0)} of ${initialRows.length} rows loaded.` : notice || (loadingProgress !== undefined ? 'Table loaded.' : activeSelection.length ? `${activeSelection.length} selected` : 'Select a row to enable contextual actions.')}</span></div>
  </div>
}

export function DacForm({ disabled = false }: { disabled?: boolean }) {
  const [saved, setSaved] = useState(false)
  const id = useId()
  return <form className="dac-form" onSubmit={event => { event.preventDefault(); setSaved(true) }}>
    <p className="required-note">* Required</p>
    <div className="form-label"><Label htmlFor={`${id}-name`} required>Name</Label><Tooltip content="Enter a descriptive group name" relationship="description"><Button type="button" className="field-info" appearance="transparent" icon={<img src="/assets/info.svg" width="16" height="16" alt="" />} aria-label="About group names" /></Tooltip></div>
    <Input id={`${id}-name`} required disabled={disabled} onChange={() => setSaved(false)} />
    <div className="form-label"><Label htmlFor={`${id}-type`}>Group type</Label><Tooltip content="Choose the group type" relationship="description"><Button type="button" className="field-info" appearance="transparent" icon={<img src="/assets/info.svg" width="16" height="16" alt="" />} aria-label="About group types" /></Tooltip></div>
    <Select id={`${id}-type`} disabled={disabled}><option>Default</option><option>Security group</option><option>Microsoft 365</option></Select>
    <fieldset disabled={disabled}><legend>Access <span className="required-note">*</span></legend>
      <RadioGroup name={`${id}-access`} required aria-label="Access">{['Private', 'Organization', 'Public', 'Guests', 'External'].map(label => <Radio key={label} value={label} label={label} />)}</RadioGroup>
    </fieldset>
    <DacButton type="submit" primary disabled={disabled}>Save changes</DacButton>
    <span role="status">{saved ? 'Your demo settings have been saved.' : ''}</span>
  </form>
}

export function SuiteHeader() {
  const [utility, setUtility] = useState('')
  return <div className="suite-wrapper">
    <header className="suite-header">
      <img className="suite-background" src="/assets/suite-header.svg" alt="" />
      <button aria-label="App launcher" onClick={() => setUtility('Apps: Dragon Admin Center')}><WaffleIcon /></button>
      <span>Healthcare admin center</span>
      <div className="suite-utilities">
        <button aria-label="Notifications" onClick={() => setUtility('You have no new notifications.')}><RingerIcon /></button>
        <button aria-label="Settings" onClick={() => setUtility('Settings: demonstration environment')}><SettingsIcon /></button>
        <button aria-label="Help" onClick={() => setUtility('Explore the component documentation below.')}><HelpIcon /></button>
        <button aria-label="Profile" onClick={() => setUtility('Signed in as Demo user')}><img src="/assets/avatar.png" width="32" height="32" alt="" /></button>
      </div>
    </header>
    {utility && <div className="utility-popover" role="status">{utility}<Button appearance="subtle" icon={<Icon name="dismiss" />} aria-label="Close utility" onClick={() => setUtility('')} /></div>}
  </div>
}

export type PageHeaderBreadcrumbs = 'none' | 'basic' | 'environment'
export type PageHeaderTabs = 'none' | 'tabs' | 'descriptions'

const pageHeaderTabs = ['First tab', 'Second tab', 'Third tab', 'Fourth tab', 'Fifth tab', 'Sixth tab']

export function PageHeader({ title = 'Page title', breadcrumbs = 'basic', description = true, link = true, actions = true, actionLabel = 'Action', tabs = 'none', onAction }: {
  title?: string
  breadcrumbs?: PageHeaderBreadcrumbs
  description?: boolean
  link?: boolean
  actions?: boolean
  actionLabel?: 'Action' | 'Delete'
  tabs?: PageHeaderTabs
  onAction?: () => void
}) {
  const [notice, setNotice] = useState('')
  const [environment, setEnvironment] = useState('Environment name')
  const [selectedTab, setSelectedTab] = useState(0)
  const id = useId()
  const tabDescription = tabs === 'descriptions'
  const supportingContent = <>
    {description && <p>{tabDescription
      ? selectedTab === 0 ? 'This is a 1-2 sentence overview of an individual tab. It helps orient new and infrequent users.' : `${pageHeaderTabs[selectedTab]} overview. It helps orient new and infrequent users.`
      : 'This is a 1-2 sentence description, which helps orient new and infrequent users with essential info about what you can do or see on this page.'}</p>}
    {link && (actions && actionLabel === 'Delete'
      ? <Button appearance="transparent" className="page-edit-link" icon={<Icon name="edit" />} iconPosition="after" onClick={() => setNotice('Edit details selected in this preview.')}>Edit details</Button>
      : <a href="https://fluent2.microsoft.design/" target="_blank" rel="noreferrer">Learn about this concept or task {!tabDescription && <img src="/assets/external.svg" width="20" height="20" alt="(opens in new tab)" />}</a>)}
  </>
  return <div className="dac-page-header">
    {breadcrumbs !== 'none' && <nav aria-label="Preview breadcrumbs">
      {breadcrumbs === 'environment' ? <Menu><MenuTrigger disableButtonEnhancement><SplitButton icon={<Icon name="environments" />} menuButton={{ 'aria-label': 'Select environment' }} onClick={() => setNotice(`${environment} selected in this preview.`)}>{environment}</SplitButton></MenuTrigger><MenuPopover><MenuList>{['Environment name', 'Demo environment'].map(name => <MenuItem key={name} onClick={() => { setEnvironment(name); setNotice(`${name} selected in this preview.`) }}>{name}</MenuItem>)}</MenuList></MenuPopover></Menu>
        : <Button appearance="subtle" onClick={() => setNotice('Home selected in this preview.')}>Home</Button>}
      <Icon name="chevron" /><Button appearance="subtle" onClick={() => setNotice('Text selected in this preview.')}>Text</Button><Icon name="chevron" /><span aria-current="page">{title}</span>
    </nav>}
    <div className="page-title-row"><h2>{title}</h2>{actions && <Button appearance="subtle" icon={<Icon name={actionLabel === 'Delete' ? 'delete' : 'circle'} />} onClick={() => { onAction?.(); setNotice('Page action completed in this preview.') }}>{actionLabel}</Button>}</div>
    {!tabDescription && <div className="page-header-description">{supportingContent}</div>}
    {tabs !== 'none' && <>
      <div className="page-header-tabs"><TabList aria-label="Page header tabs" selectedValue={selectedTab} onTabSelect={(_, data) => {
        if (typeof data.value === 'number') setSelectedTab(data.value)
      }}>{pageHeaderTabs.slice(0, selectedTab === 5 ? 6 : 5).map((label, index) => <Tab key={label} id={`${id}-tab-${index}`} value={index} aria-controls={tabDescription ? `${id}-panel` : undefined}>{label}</Tab>)}</TabList>
        <Menu><MenuTrigger disableButtonEnhancement><Button appearance="subtle" icon={<Icon name="more" />} aria-label="More tabs" /></MenuTrigger><MenuPopover><MenuList><MenuItem onClick={() => setSelectedTab(5)}>Sixth tab</MenuItem></MenuList></MenuPopover></Menu>
      </div>
      {tabDescription && <div className="page-header-description" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selectedTab}`}>{supportingContent}</div>}
    </>}
    {notice && <span className="preview-notice" role="status">{notice}</span>}
  </div>
}

export function MainTemplate() {
  const [expanded, setExpanded] = useState(true)
  return <div className="main-template"><SuiteHeader /><div className="template-body">
    <nav className={`template-nav ${expanded ? '' : 'collapsed'}`} aria-label="Preview navigation"><Button appearance="subtle" icon={<Icon name="menu" />} aria-label="Toggle preview navigation" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} />{expanded && <span className="template-nav-placeholder">Nav placeholder</span>}</nav>
    <section className="template-main" aria-label="Preview main content"><PageHeader /><MessageBar intent="error"><MessageBarBody><MessageBarTitle>Descriptive title</MessageBarTitle>Message providing information to the user with actionable insights.</MessageBarBody></MessageBar></section>
  </div></div>
}
