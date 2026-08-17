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

function Tasks() {
  const [tasks, setTasks] = useState(initialTasks)

  const cycleStatus = (id) => {
    setTasks((current) => current.map((task) => {
      if (task.id !== id) return task
      const next = task.status === 'Todo' ? 'In Progress' : task.status === 'In Progress' ? 'Done' : 'Todo'
      return { ...task, status: next }
    }))
  }

  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id))

  const addTask = () => {
    const id = Date.now()
    setTasks((current) => [...current, { id, title: 'New workspace task', project: 'Platform', priority: 'Medium', status: 'Todo', assignee: 'Dev' }])
  }

  const todo = tasks.filter((task) => task.status === 'Todo').length
  const progress = tasks.filter((task) => task.status === 'In Progress').length
  const done = tasks.filter((task) => task.status === 'Done').length

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05050b]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-160px] top-[15%] h-[480px] w-[480px] rounded-full bg-cyan-500/8 blur-[150px]" />
        <div className="absolute right-[-140px] bottom-[-100px] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[150px]" />
      </div>

      <header className="relative z-10 flex h-[78px] items-center justify-between border-b border-white/[0.06] bg-[#07070f]/80 px-6 backdrop-blur-xl sm:px-8">
        <div><div className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-600">Workspace / Tasks</div><h1 className="mt-1 text-xl font-bold text-white">Tasks</h1></div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">D</div>
      </header>

      <section className="relative z-10 space-y-7 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><div className="text-[9px] font-bold uppercase tracking-[0.22em] text-cyan-400">Work queue</div><h2 className="mt-2 text-3xl font-black tracking-tight text-white">Execution board.</h2><p className="mt-2 text-sm text-slate-500">Organize, prioritize, and move work forward.</p></div>
          <button onClick={addTask} className="flex w-fit items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:border-violet-300/40 hover:bg-violet-500/20"><span className="text-lg">+</span> New task</button>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            ['TOTAL', tasks.length, 'violet'],
            ['TODO', todo, 'slate'],
            ['IN PROGRESS', progress, 'cyan'],
            ['DONE', done, 'emerald'],
          ].map(([label, value, tone]) => (
            <div key={label} className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 backdrop-blur-xl">
              <div className={`text-[9px] font-bold uppercase tracking-[0.18em] ${tone === 'cyan' ? 'text-cyan-400' : tone === 'emerald' ? 'text-emerald-400' : tone === 'violet' ? 'text-violet-400' : 'text-slate-600'}`}>{label}</div>
              <div className="mt-2 text-3xl font-black text-white">{String(value).padStart(2, '0')}</div>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 border-b border-white/[0.06] bg-white/[0.02] px-6 py-3 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-700 lg:grid">
            <span>Task</span><span>Project</span><span>Priority</span><span>Status</span><span>Owner</span><span>Action</span>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {tasks.map((task) => (
              <div key={task.id} className="group grid grid-cols-1 gap-4 px-5 py-5 transition hover:bg-violet-500/[0.025] lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] lg:items-center lg:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <button onClick={() => cycleStatus(task.id)} className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${task.status === 'Done' ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300' : 'border-white/[0.08] bg-white/[0.025] text-slate-600 hover:border-cyan-400/30 hover:text-cyan-300'}`}>
                    {task.status === 'Done' ? '✓' : '•'}
                  </button>
                  <span className="truncate text-sm font-semibold text-slate-300">{task.title}</span>
                </div>
                <span className="text-sm text-slate-500">{task.project}</span>
                <span className={`w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold ${priorityStyles[task.priority]}`}>{task.priority}</span>
                <button onClick={() => cycleStatus(task.id)} className={`w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyles[task.status]}`}>{task.status}</button>
                <span className="flex items-center gap-2 text-sm text-slate-500"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/10 text-[10px] font-bold text-violet-300">{task.assignee[0]}</span>{task.assignee}</span>
                <button onClick={() => deleteTask(task.id)} className="w-fit rounded-lg border border-white/[0.06] px-3 py-1.5 text-[10px] font-semibold text-slate-600 transition hover:border-rose-400/20 hover:bg-rose-400/5 hover:text-rose-300">Delete</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Tasks