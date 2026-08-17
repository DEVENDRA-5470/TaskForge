import { useState } from 'react'

const initialTasks = [
  { id: 1, title: 'Set up Azure DevOps repository', project: 'Platform', priority: 'High', status: 'In Progress', assignee: 'Dev' },
  { id: 2, title: 'Design dashboard experience', project: 'Product', priority: 'Medium', status: 'Todo', assignee: 'Aarav' },
  { id: 3, title: 'Create deployment pipeline', project: 'Platform', priority: 'High', status: 'Todo', assignee: 'Dev' },
  { id: 4, title: 'Write onboarding documentation', project: 'Operations', priority: 'Low', status: 'Done', assignee: 'Maya' },
]

const priorityStyles = {
  High: 'border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-300',
  Medium: 'border-amber-400/20 bg-amber-400/10 text-amber-300',
  Low: 'border-white/[0.08] bg-white/[0.03] text-slate-400',
}

const statusStyles = {
  Todo: 'border-white/[0.08] bg-white/[0.03] text-slate-400',
  'In Progress': 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300',
  Done: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
}

function Icon({ name, className = 'h-5 w-5' }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', className }
  const paths = {
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    list: <><path d="M8 6h11M8 12h11M8 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    rocket: <><path d="M14 5c2-2 5-2 5-2s0 3-2 5l-5 5-4-4 6-4Z" /><path d="m8 9-3 1-2 4 5-1M15 14l-1 5 4-2 1-3" /><circle cx="15.5" cy="7.5" r="1" /></>,
    activity: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    trend: <><path d="M4 16l5-5 3 3 7-8" /><path d="M14 6h5v5" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Metric({ icon, label, value, hint, tone = 'violet', meta }) {
  const tones = {
    violet: 'border-violet-400/15 bg-violet-400/10 text-violet-300',
    cyan: 'border-cyan-400/15 bg-cyan-400/10 text-cyan-300',
    emerald: 'border-emerald-400/15 bg-emerald-400/10 text-emerald-300',
    pink: 'border-fuchsia-400/15 bg-fuchsia-400/10 text-fuchsia-300',
  }

  return (
    <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/[0.13] hover:bg-white/[0.035]">
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tones[tone]}`}>
          <Icon name={icon} />
        </div>
        {meta && <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-600">{meta}</span>}
      </div>
      <p className="mt-5 text-sm text-slate-500">{label}</p>
      <div className="mt-1 text-3xl font-bold tracking-tight text-white">{value}</div>
      <p className="mt-1 text-xs text-slate-600">{hint}</p>
    </div>
  )
}

function Overview() {
  const [tasks, setTasks] = useState(initialTasks)
  const completed = tasks.filter((task) => task.status === 'Done').length
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length
  const total = tasks.length
  const completionRate = total ? Math.round((completed / total) * 100) : 0

  const cycleStatus = (id) => {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) return task
        const next = task.status === 'Todo' ? 'In Progress' : task.status === 'In Progress' ? 'Done' : 'Todo'
        return { ...task, status: next }
      }),
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05050b]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/12 blur-[140px]" />
        <div className="absolute right-[-160px] top-[18%] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute bottom-[-200px] left-[35%] h-[480px] w-[480px] rounded-full bg-fuchsia-600/8 blur-[150px]" />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(139,92,246,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.8) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      </div>

      <header className="relative z-10 flex h-[78px] items-center justify-between border-b border-white/[0.06] bg-[#07070f]/80 px-6 backdrop-blur-xl sm:px-8">
        <div>
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-slate-600">
            <span>Workspace</span><span className="text-violet-500">/</span><span className="text-cyan-400">Overview</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-white">Good morning, Dev.</h1>
        </div>
        <div className="flex items-center gap-3">
          <button aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-slate-500 transition hover:border-cyan-400/25 hover:text-cyan-300">
            <Icon name="bell" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_9px_#22d3ee]" />
          </button>
          <div className="hidden h-6 w-px bg-white/[0.07] sm:block" />
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white shadow-[0_0_20px_rgba(139,92,246,.2)]">D</div>
        </div>
      </header>

      <section className="relative z-10 space-y-7 p-6 sm:p-8 lg:p-10">
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/15 bg-gradient-to-br from-violet-950/40 via-[#0b0b16] to-cyan-950/20 p-7 shadow-[0_0_50px_rgba(124,58,237,.07)] sm:p-9">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-violet-500/15 blur-[110px]" />
          <div className="absolute bottom-[-120px] right-[20%] h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px]" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                <span className="relative flex h-1.5 w-1.5"><span className="absolute h-full w-full animate-ping rounded-full bg-cyan-400 opacity-50" /><span className="relative h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" /></span>
                Sprint 12 <span className="text-cyan-700">/</span> Active
              </div>
              <h2 className="mt-5 max-w-2xl text-1xl font-black tracking-[-0.03em] text-white sm:text-5xl">Ship faster <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">Stay aligned.</span></h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">One workspace for projects, tasks, people and deployments.</p>
            </div>
            <button onClick={() => alert('Task creation will be connected to the backend in Phase 2.')} className="group flex w-fit items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-100 shadow-[0_0_25px_rgba(139,92,246,.1)] transition hover:border-violet-300/50 hover:bg-violet-500/20">
              <span className="text-lg">+</span> New task <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric icon="list" label="Total tasks" value={total.toString().padStart(2, '0')} hint="Across active projects" tone="violet" meta="WORKLOAD" />
          <Metric icon="clock" label="In progress" value={inProgress.toString().padStart(2, '0')} hint="Currently being worked on" tone="cyan" meta="ACTIVE" />
          <Metric icon="check" label="Completed" value={completed.toString().padStart(2, '0')} hint={`${completionRate}% completion rate`} tone="emerald" meta={`${completionRate}%`} />
          <Metric icon="rocket" label="Deployment" value="Healthy" hint="Last deployed 18 min ago" tone="emerald" meta="LIVE" />
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-slate-600"><Icon name="activity" className="h-4 w-4" /> Work queue</div>
              <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white">Recent tasks</h3>
            </div>
            <button className="group flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-cyan-300">View all <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" /></button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl">
            <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_1fr] border-b border-white/[0.06] bg-white/[0.02] px-6 py-3 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-700 md:grid">
              <span>Task</span><span>Project</span><span>Priority</span><span>Status</span><span>Owner</span>
            </div>
            <div className="divide-y divide-white/[0.05]">
              {tasks.map((task) => (
                <button key={task.id} onClick={() => cycleStatus(task.id)} className="group grid w-full grid-cols-1 gap-4 px-5 py-4 text-left transition hover:bg-violet-500/[0.025] md:grid-cols-[2fr_1fr_1fr_1fr_1fr] md:items-center md:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${task.status === 'Done' ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300' : 'border-white/[0.08] bg-white/[0.025] text-slate-600 group-hover:border-cyan-400/20 group-hover:text-cyan-300'}`}>
                      {task.status === 'Done' ? <Icon name="check" className="h-4 w-4" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                    </span>
                    <span className="truncate text-sm font-semibold text-slate-300">{task.title}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-500">{task.project}</span>
                  <span className={`w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold ${priorityStyles[task.priority]}`}>{task.priority}</span>
                  <span className={`w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyles[task.status]}`}>{task.status}</span>
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 text-[10px] font-bold text-violet-300">{task.assignee[0]}</span>
                    {task.assignee}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <footer className="flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-[10px] font-medium text-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <span>TaskForge v1.0.0</span>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_#34d399]" /> Systems operational</span>
        </footer>
      </section>
    </div>
  )
}

export default Overview