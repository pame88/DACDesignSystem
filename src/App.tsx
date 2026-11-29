import { useEffect, useRef, useState } from 'react'
import { catalog, colorTokens, figmaUrl } from './catalog'
import type { CatalogEntry } from './catalog'
import { DacButton, DacDialog, DacDrawer, DacForm, DacNavigation, DacPicker, DacTable, DacToast, MainTemplate, PageHeader, SuiteHeader } from './components'
import type { DrawerFooterState, NotificationType, PageHeaderBreadcrumbs, PageHeaderTabs, PickerType, RowSelectionMode } from './components'
import './App.css'
import { Button, Checkbox, Input, Select, Switch } from '@fluentui/react-components'
import { Icon } from './icons'

type PageId = 'overview' | 'colors' | 'typography' | CatalogEntry['id']
function readRoute(): PageId {
  const route = location.hash.slice(1)
  return route === 'colors' || route === 'typography' || catalog.some(entry => entry.id === route) ? route as PageId : 'overview'
}

function App() {
  const [page, setPage] = useState<PageId>(readRoute)
  const [search, setSearch] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onHash = () => { setPage(readRoute()); setMobileNav(false); window.scrollTo(0, 0) }
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setMobileNav(true); searchInput.current?.focus()
      }
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey) }
  }, [])
  const entry = catalog.find(item => item.id === page)
  const matches = catalog.filter(item => `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(search.toLowerCase()))
  function navLink(id: PageId, name: string) {
    return <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined} onClick={() => setMobileNav(false)}>{name}{page === id && <span className="nav-active-dot" />}</a>
  }
  return <div className="app">
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
    {mobileNav && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
    <aside className={`sidebar ${mobileNav ? 'is-open' : ''}`}>
      <a href="#overview" className="brand"><span className="brand-mark" aria-hidden="true">D</span><span>Dragon Admin Center<span className="brand-subtitle">DESIGN SYSTEM</span></span></a>
      <Input className="sidebar-search" contentBefore={<Icon name="search" />} input={{ ref: searchInput }} value={search} onChange={(_, data) => setSearch(data.value)} placeholder="Find a component..." aria-label="Find a component" />
      <nav className="primary-nav" aria-label="Design system">
        {!search && <><p className="nav-section">GET STARTED</p>{navLink('overview', 'Overview')}<p className="nav-section">FOUNDATIONS</p>{navLink('colors', 'Color tokens')}{navLink('typography', 'Typography & spacing')}</>}
        {(['Templates', 'Components'] as const).map(category => {
          const items = matches.filter(item => item.category === category)
          return items.length > 0 && <div key={category}><p className="nav-section">{category.toUpperCase()}<span>{items.length}</span></p>{items.map(item => navLink(item.id, item.name))}</div>
        })}
        {search && !matches.length && <p className="nav-empty">No components found.<br />Try "table" or "dialog".</p>}
      </nav>
      <div className="sidebar-footer"><a href={figmaUrl} target="_blank" rel="noreferrer">Open Figma library <Icon name="open" /></a></div>
    </aside>
    <div className="workspace">
      <header className="topbar"><Button appearance="subtle" className="mobile-menu" icon={<Icon name="menu" />} aria-label="Open navigation" onClick={() => setMobileNav(!mobileNav)} /><div className="breadcrumb">Dragon Admin Center <span>/</span><strong>{entry?.category ?? (page === 'overview' ? 'Get started' : 'Foundations')}</strong></div><span className="workspace-badge">DAC</span></header>
      <main id="main-content" tabIndex={-1}>
        {page === 'overview' ? <Overview onBrowse={() => document.getElementById('component-library')?.scrollIntoView({ behavior: 'smooth' })} /> :
          page === 'colors' || page === 'typography' ? <Foundations page={page} /> :
          entry ? <ComponentPage key={entry.id} entry={entry} /> : null}
      </main>
      <footer className="page-footer"><span>Dragon Admin Center <span className="footer-divider">/</span> Design system</span><span>Designed for clarity. Built for consistency.</span></footer>
    </div>
  </div>
}

function Overview({ onBrowse }: { onBrowse: () => void }) {
  return <div className="content overview">
    <div className="eyebrow"><span className="live-dot" /> THE BUILDING BLOCKS OF DRAGON</div>
    <section className="hero">
      <div className="hero-copy"><h1>One system.<br /><span>Every detail, considered.</span></h1><p>A shared language for the Dragon Admin Center.<br />Explore the foundations, components, and patterns<br className="wide-only" /> that make complex experiences feel simple.</p><div className="hero-actions"><Button appearance="primary" icon={<Icon name="next" />} iconPosition="after" onClick={onBrowse}>Explore components</Button><a href={figmaUrl} target="_blank" rel="noreferrer">View in Figma <Icon name="open" /></a></div><div className="hero-meta"><span className="avatar-stack"><span>DS</span><span>UX</span><span>UI</span></span><span>A toolkit for designers & developers</span></div></div>
      <div className="hero-art" aria-label="A composition of design system building blocks">
        <div className="art-grid" />
        <div className="art-label">CONSISTENT BY DESIGN <Icon name="arrow" /></div>
        <div className="art-type"><span>Segoe UI</span><strong>Aa</strong><small>Clear at every size.</small></div>
        <div className="art-colors"><span /><span /><span /><span /><span /></div>
        <div className="art-toast"><img src="/assets/success.svg" alt="" width="16" height="16" /><div><strong>Everything in its place</strong><span>Made to work together.</span></div><Icon name="check" className="art-check" /></div>
        <div className="art-actions"><span>Primary action <Icon name="arrow" /></span><span>Secondary</span></div>
        <span className="art-caption">DRAGON / FOUNDATIONS + COMPONENTS</span>
      </div>
    </section>
    <div className="stats-strip"><div><strong>{String(catalog.length).padStart(2, '0')}</strong><span>Live components</span></div><div><strong>10</strong><span>Color tokens</span></div><div><strong>Aa</strong><span>Segoe UI typography</span></div><div><Icon name="open" className="stat-symbol" /><span>Figma source links</span></div></div>
    <section className="foundations-callout"><Icon name="foundations" className="callout-icon" /><div><span className="small-label">START WITH THE ESSENTIALS</span><h2>Good experiences start with strong foundations.</h2><p>Purposeful color, clear typography, and a little breathing room.</p></div><a href="#colors">Explore foundations <Icon name="next" /></a></section>
    <section id="component-library" className="library-section">
      <div className="section-heading"><div><span className="eyebrow">THE COMPONENT LIBRARY</span><h2>Familiar pieces. Thoughtful possibilities.</h2><p>Production-inspired building blocks. Ready to explore, adapt, and compose.</p></div><span className="count-pill">{catalog.length} components</span></div>
      <div className="component-grid">{catalog.map(item => <a className="component-card" href={`#${item.id}`} key={item.id}>
        <div className={`card-preview preview-${item.id}`} aria-hidden="true"><Miniature kind={item.id} /></div>
        <div className="card-content"><div><h3>{item.name}</h3><Icon name="arrow" className="card-arrow" /></div><p>{item.description}</p><span className="card-label"><span />{item.category === 'Templates' ? 'COMPOSITION' : 'INTERACTIVE EXAMPLE'}</span></div>
      </a>)}</div>
    </section>
    <section className="bottom-callout"><span className="bottom-mark" aria-hidden="true">D</span><div><h2>A shared source of truth.</h2><p>From the first frame to the final interaction. Keep design and code in sync.</p></div><a href={figmaUrl} target="_blank" rel="noreferrer">Open the Figma library <Icon name="open" /></a></section>
  </div>
}

function Miniature({ kind }: { kind: CatalogEntry['id'] }) {
  if (kind === 'table') return <div className="mini-table"><div className="mini-toolbar"><b><Icon name="add" /> Add</b><span><Icon name="delete" />Delete</span><i /></div><div className="mini-row mini-header"><span>Name</span><span>Status</span><span>Type</span></div>{['Clinical operations', 'Care team', 'Administration'].map(name => <div className="mini-row" key={name}><span>{name}</span><span className="mini-complete"><Icon name="success" /> Complete</span><span>Group</span></div>)}</div>
  if (kind === 'dialog') return <div className="mini-dialog"><strong>Unsaved changes</strong><p>Your changes will be lost if you continue.</p><div><span>Yes, leave</span><span>No, stay</span></div></div>
  if (kind === 'drawer') return <div className="mini-drawer"><div><strong>Title</strong><Icon name="dismiss" /></div><section>SWAP WITH CONTENT COMPONENT</section><footer><span>Primary</span><span>Cancel</span></footer></div>
  if (kind === 'picker') return <div className="mini-picker"><span>Label</span><div>Firstname Lastname <Icon name="down" /></div><section>{Array.from({ length: 3 }, (_, index) => <span key={index}>Firstname Lastname</span>)}</section></div>
  if (kind === 'toast') return <div className="mini-toast"><img src="/assets/success.svg" width="16" height="16" alt="" /><div><strong>Success message</strong><span>Details about successful completion.</span></div><Icon name="dismiss" /></div>
  if (kind === 'fields') return <div className="mini-fields"><span>Name <b>*</b></span><i /><span>Group type</span><i>Default <Icon name="down" /></i></div>
  if (kind === 'global-header') return <div className="mini-suite"><Icon name="apps" /><strong>Healthcare admin center</strong><Icon name="settings" /><img src="/assets/avatar.png" width="22" height="22" alt="" /></div>
  if (kind === 'navigation') return <div className="mini-navigation"><Icon name="menu" />{['Home', 'Solutions', 'Dragon Copilot', 'Environment configuration', 'Organization', 'Library', 'Management', 'Environments', 'Billing plans'].map(label => <span key={label}>{label}</span>)}</div>
  if (kind === 'page-header') return <div className="mini-page"><small>Home <Icon name="chevron" /> Groups</small><strong>Groups</strong><p>Manage your organization's groups and access.</p><span>Learn more <Icon name="open" /></span></div>
  return <div className="mini-template"><div><Icon name="apps" /> <span>Healthcare admin center</span></div><section><aside><i /><i /><i /></aside><div><strong>Groups</strong><i /><i /><i /></div></section></div>
}

function ComponentPage({ entry }: { entry: CatalogEntry }) {
  const [compact, setCompact] = useState(false)
  const [selectionMode, setSelectionMode] = useState<RowSelectionMode>('multi')
  const [disabled, setDisabled] = useState(false)
  const [extraConfirm, setExtraConfirm] = useState(false)
  const [drawerNav, setDrawerNav] = useState(false)
  const [drawerTabs, setDrawerTabs] = useState(false)
  const [drawerFooterState, setDrawerFooterState] = useState<DrawerFooterState>('enabled')
  const [pickerType, setPickerType] = useState<PickerType>('people')
  const [headerBreadcrumbs, setHeaderBreadcrumbs] = useState<PageHeaderBreadcrumbs>('basic')
  const [headerDescription, setHeaderDescription] = useState(true)
  const [headerLink, setHeaderLink] = useState(true)
  const [headerActions, setHeaderActions] = useState(false)
  const [headerTabs, setHeaderTabs] = useState<PageHeaderTabs>('none')
  const [notificationType, setNotificationType] = useState<NotificationType>('success')
  const [toastVisible, setToastVisible] = useState(true)
  const [previewWidth, setPreviewWidth] = useState<'full' | 'narrow'>('full')
  const figmaIcon = <img src="/assets/figma.svg" width="16" height="16" alt="" />
  return <div className="content detail-content">
    <div className="detail-eyebrow"><a href="#overview">Component library</a><span>/</span>{entry.name}</div>
    <div className="detail-title"><div><span className="eyebrow">{entry.category.toUpperCase()}</span><h1>{entry.name}</h1><p>{entry.description}</p></div><div className="detail-actions">
      {entry.accessibilityNode
        ? <Button as="a" role="link" className="source-button" href={`${figmaUrl}?node-id=${entry.accessibilityNode}`} target="_blank" rel="noreferrer" icon={<Icon name="accessibility" />}>View accessibility</Button>
        : <Button className="source-button" disabled icon={<Icon name="accessibility" />}>View accessibility</Button>}
      <Button as="a" role="link" className="source-button" href={`${figmaUrl}?node-id=${entry.id === 'dialog' ? extraConfirm ? '4131-5176' : '4131-5161' : entry.node}`} target="_blank" rel="noreferrer" icon={figmaIcon}>View specifications</Button>
    </div></div>
    <section className="playground" data-component={entry.id} aria-label={`${entry.name} playground`}>
      <div className="playground-toolbar"><span className="preview-label">Preview</span>{!['dialog', 'drawer', 'picker', 'navigation'].includes(entry.id) && <div className="viewport-controls"><span>Viewport</span><button aria-pressed={previewWidth === 'full'} onClick={() => setPreviewWidth('full')}>Full</button><button aria-pressed={previewWidth === 'narrow'} onClick={() => setPreviewWidth('narrow')}>375px</button></div>}</div>
      <div className={`preview-stage ${entry.id === 'main-template' ? 'template-stage' : ''}`}><div className={`preview-content ${previewWidth === 'narrow' ? 'narrow' : ''}`}>
        {entry.id === 'table' && <DacTable compact={compact} selectionMode={selectionMode} />}
        {entry.id === 'dialog' && <DacDialog key={String(extraConfirm)} extraConfirm={extraConfirm} />}
        {entry.id === 'drawer' && <DacDrawer nav={drawerNav} footerState={drawerFooterState} tabs={drawerTabs} />}
        {entry.id === 'picker' && <DacPicker key={pickerType} type={pickerType} />}
        {entry.id === 'toast' && <div className="demo-stack">{toastVisible ? <DacToast type={notificationType} onDismiss={() => setToastVisible(false)} /> : <p className="muted">Notification dismissed.</p>}<DacButton onClick={() => setToastVisible(true)}>Show notification</DacButton></div>}
        {entry.id === 'fields' && <DacForm disabled={disabled} />}
        {entry.id === 'global-header' && <SuiteHeader />}
        {entry.id === 'navigation' && <DacNavigation />}
        {entry.id === 'page-header' && <PageHeader breadcrumbs={headerBreadcrumbs} description={headerDescription} link={headerLink} actions={headerActions} actionLabel="Delete" tabs={headerTabs} />}
        {entry.id === 'main-template' && <MainTemplate />}
      </div></div>
      {entry.id !== 'navigation' && <div className="controls-panel"><span className="small-label">PLAYGROUND CONTROLS</span>
        {entry.id === 'table' ? <><label>Row selection<Select value={selectionMode} onChange={(_, data) => {
          if (data.value === 'none' || data.value === 'single' || data.value === 'multi') setSelectionMode(data.value)
        }}><option value="none">None</option><option value="single">Single</option><option value="multi">Multi</option></Select></label><Checkbox label="Compact density" checked={compact} onChange={(_, data) => setCompact(data.checked === true)} /></> :
          entry.id === 'fields' ? <Checkbox label="Disabled" checked={disabled} onChange={(_, data) => setDisabled(data.checked === true)} /> :
          entry.id === 'dialog' ? <Checkbox label="Extra confirm" checked={extraConfirm} onChange={(_, data) => setExtraConfirm(data.checked === true)} /> :
          entry.id === 'drawer' ? <><Switch label="Nav" checked={drawerNav} onChange={(_, data) => setDrawerNav(data.checked)} /><label>Footer state<Select value={drawerFooterState} onChange={(_, data) => {
            if (data.value === 'disabled' || data.value === 'enabled' || data.value === 'processing') setDrawerFooterState(data.value)
          }}><option value="disabled">Disabled</option><option value="enabled">Enabled</option><option value="processing">Processing</option></Select></label><Switch label="Tabs" checked={drawerTabs} onChange={(_, data) => setDrawerTabs(data.checked)} /></> :
          entry.id === 'picker' ? <label>Type<Select value={pickerType} onChange={(_, data) => {
            if (data.value === 'people' || data.value === 'tags') setPickerType(data.value)
          }}><option value="people">People</option><option value="tags">Tags</option></Select></label> :
          entry.id === 'toast' ? <label>Notification type<Select value={notificationType} onChange={(_, data) => {
            if (data.value === 'success' || data.value === 'error' || data.value === 'informational') setNotificationType(data.value)
          }}><option value="success">Success</option><option value="error">Error</option><option value="informational">Informational</option></Select></label> :
          entry.id === 'page-header' ? <><label>Breadcrumbs<Select value={headerBreadcrumbs} onChange={(_, data) => {
            if (data.value === 'none' || data.value === 'basic' || data.value === 'environment') setHeaderBreadcrumbs(data.value)
          }}><option value="none">None</option><option value="basic">Basic</option><option value="environment">Environment selector</option></Select></label><Switch label="Description" checked={headerDescription} onChange={(_, data) => setHeaderDescription(data.checked)} /><Switch label="Link" checked={headerLink} onChange={(_, data) => setHeaderLink(data.checked)} /><Switch label="Page actions" checked={headerActions} onChange={(_, data) => setHeaderActions(data.checked)} /><label>Tabs<Select value={headerTabs} onChange={(_, data) => {
            if (data.value === 'none' || data.value === 'tabs' || data.value === 'descriptions') setHeaderTabs(data.value)
          }}><option value="none">None</option><option value="tabs">Tabs</option><option value="descriptions">Tabs with descriptions</option></Select></label></> :
          <span className="muted">Use the preview actions to explore this composition.</span>}
      </div>}
    </section>
    {entry.id === 'table' && <TableLoading />}
    <div className="detail-pagination"><a href="#overview"><Icon name="back" /> All components</a><a href={`#${catalog[(catalog.findIndex(item => item.id === entry.id) + 1) % catalog.length].id}`}>Next component <Icon name="next" /></a></div>
  </div>
}

function TableLoading() {
  const section = useRef<HTMLElement>(null)
  const [cycle, setCycle] = useState(0)
  const [progress, setProgress] = useState(-1)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setCycle(value => value + 1)
        observer.disconnect()
      }
    }, { threshold: 0.25 })
    if (section.current) observer.observe(section.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!cycle) return
    const timers = [0, 1, 2, 3].map((value, index) => window.setTimeout(() => setProgress(value), 3000 + index * 400))
    timers.push(window.setTimeout(() => {
      setProgress(-1)
      setCycle(value => value + 1)
    }, 5200))
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [cycle])
  return <section ref={section} className="loading-section" aria-labelledby="table-loading-title">
    <div className="detail-title"><div><h2 id="table-loading-title">Loading</h2><p>Once the page header is ready, use Fluent skeletons if the table needs more time to load. The header appears first, then rows progressively replace their placeholders.</p></div></div>
    <div className="playground">
      <div className="playground-toolbar"><span className="preview-label">Progressive loading</span></div>
      <div className="preview-stage"><DacTable key={cycle} loadingProgress={progress} /></div>
    </div>
  </section>
}

function Foundations({ page }: { page: 'colors' | 'typography' }) {
  return <div className="content foundations-page"><div className="eyebrow">FOUNDATIONS</div><h1>{page === 'colors' ? 'Color tokens' : 'Typography & spacing'}</h1><p className="page-description">The small decisions that bring consistency to every experience. Extracted from the Figma source.</p>
    {page === 'colors' ? <><div className="foundation-note">A purposeful palette, not just a set of colors. Choose tokens by their role in the interface.</div><div className="token-grid">{colorTokens.map(token => <div className="token-card" key={token.token}><div className="token-swatch" style={{ backgroundColor: token.value }} /><div><h2>{token.name}</h2><span>{token.role}</span><code>{token.value}</code><code>{token.token}</code></div></div>)}</div></> :
      <><section className="type-specimen"><span className="small-label">THE DRAGON TYPEFACE</span><div className="large-aa">Aa</div><h2>Segoe UI</h2><p>Familiar, readable, and built for interfaces.</p></section><section className="type-scale"><h2>Type scale</h2>{[{ name: 'Page title', size: 32, height: 40, weight: 600 }, { name: 'Subtitle', size: 20, height: 28, weight: 600 }, { name: 'Body strong', size: 14, height: 20, weight: 600 }, { name: 'Body', size: 14, height: 20, weight: 400 }].map(type => <div key={type.name}><span>{type.name}<small>{type.size}px / {type.height}px · {type.weight}</small></span><p style={{ fontSize: type.size, lineHeight: `${type.height}px`, fontWeight: type.weight }}>Clarity in every detail.</p></div>)}</section><section className="spacing-scale"><h2>Spacing</h2><p>Source values for consistent vertical rhythm and horizontal alignment.</p>{[4, 8, 12, 16, 20, 24, 32].map(value => <div key={value}><code>{value}px</code><span style={{ width: value * 5 }} /></div>)}</section></>}
  </div>
}

export default App
