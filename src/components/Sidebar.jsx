import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const nav = [
  { name: 'Overview', path: '/', icon: 'grid' },
  { name: 'Projects', path: '/projects', icon: 'layers' },
  { name: 'Tasks', path: '/tasks', icon: 'check' },
  { name: 'Team', path: '/team', icon: 'users' },
]

function Icon({ name, className = 'h-[18px] w-[18px]' }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
  }

  const paths = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    layers: <><path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" /><path d="m3.5 12 8.5 4.5 8.5-4.5" /><path d="m3.5 16.5 8.5 4.5 8.5-4.5" /></>,
    check: <><rect x="4" y="3.5" width="16" height="17" rx="3" /><path d="m8 10.5 1.8 1.8 4-4" /><path d="M8 16h8" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.6-3.2 2.5-5 5.5-5s4.9 1.8 5.5 5" /><path d="M15 6.5a3 3 0 0 1 0 5.8M17 14.5c1.8.8 2.9 2.2 3.5 4.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 1.6-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.3v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.6-1.6.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.3h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L9 5.1l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h2.3v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.6 1.6-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V12h-.2a1.7 1.7 0 0 0-1.6 1 1.7 1.7 0 0 0-.3 2Z" /></>,
  }

  return <svg {...common}>{paths[name]}</svg>
}

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b0b16]/90 text-slate-300 shadow-xl backdrop-blur lg:hidden"
        aria-label="Open navigation"
      >
        <Icon name="menu" />
      </button>

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.07] bg-[#080810]/95 backdrop-blur-2xl transition-all duration-300 lg:sticky lg:top-0 lg:z-20',
          collapsed ? 'w-[76px]' : 'w-[264px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        <div className={['flex h-[78px] shrink-0 items-center border-b border-white/[0.06]', collapsed ? 'justify-center px-3' : 'justify-between px-5'].join(' ')}>
          <div className={['flex items-center', collapsed ? 'justify-center' : 'gap-3'].join(' ')}>
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-xs font-black tracking-wider text-white shadow-[0_0_24px_rgba(139,92,246,.28)]">
              TF
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#080810] bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
            </div>

            {!collapsed && (
              <div>
                <div className="text-[15px] font-bold tracking-tight text-white">TaskForge</div>
                <div className="mt-0.5 text-[10px] font-medium text-slate-500">Engineering workspace</div>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white/[0.05] hover:text-slate-300 lg:flex"
              aria-label="Collapse sidebar"
            >
              <Icon name="chevron" className="h-4 w-4 rotate-180" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="hidden justify-center px-3 pt-3 lg:flex">
            <button
              onClick={() => setCollapsed(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white/[0.05] hover:text-slate-300"
              aria-label="Expand sidebar"
            >
              <Icon name="chevron" className="h-4 w-4" />
            </button>
          </div>
        )}

        {!collapsed && (
          <div className="px-4 pt-4">
            <button className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-left transition hover:border-violet-400/20 hover:bg-violet-500/[0.04]">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-[10px] font-bold text-violet-300">TF</div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-slate-200">TaskForge</div>
                <div className="truncate text-[10px] text-slate-600">Engineering workspace</div>
              </div>
              <span className="text-slate-600">⌄</span>
            </button>
          </div>
        )}

        <nav className="flex-1 px-3 pt-6">
          {!collapsed && <div className="mb-2 px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-700">Workspace</div>}

          <div className="space-y-1">
            {nav.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                title={collapsed ? item.name : undefined}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  [
                    'group relative flex items-center rounded-xl transition-all duration-200',
                    collapsed ? 'mx-auto h-11 w-11 justify-center' : 'gap-3 px-3 py-2.5',
                    isActive
                      ? 'bg-gradient-to-r from-violet-500/15 to-cyan-400/[0.04] text-white ring-1 ring-inset ring-violet-400/15'
                      : 'text-slate-500 hover:bg-white/[0.035] hover:text-slate-200',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="absolute left-0 h-5 w-0.5 rounded-full bg-gradient-to-b from-violet-400 to-cyan-400 shadow-[0_0_10px_#8b5cf6]" />}
                    <span className={isActive ? 'text-violet-300' : 'text-slate-600 group-hover:text-slate-300'}>
                      <Icon name={item.icon} />
                    </span>
                    {!collapsed && <span className="text-[13px] font-medium">{item.name}</span>}
                    {isActive && !collapsed && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="space-y-3 p-3">
          <div className={['border border-emerald-400/10 bg-emerald-400/[0.025]', collapsed ? 'rounded-xl p-2' : 'rounded-xl p-3'].join(' ')}>
            <div className={['flex items-center', collapsed ? 'justify-center' : 'gap-3'].join(' ')}>
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </span>
              {!collapsed && (
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-slate-300">Production</span>
                    <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-[8px] font-bold text-emerald-400">LIVE</span>
                  </div>
                  <div className="mt-0.5 truncate text-[10px] text-slate-600">All systems operational</div>
                </div>
              )}
            </div>
          </div>

          <button className={['flex w-full items-center rounded-xl transition hover:bg-white/[0.035]', collapsed ? 'justify-center p-2' : 'gap-3 p-2'].join(' ')}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">D</div>
            {!collapsed && (
              <>
                <div className="min-w-0 flex-1 text-left">
                  <div className="truncate text-xs font-semibold text-slate-300">Dev</div>
                  <div className="truncate text-[10px] text-slate-600">Administrator</div>
                </div>
                <Icon name="settings" className="h-4 w-4 text-slate-600" />
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar