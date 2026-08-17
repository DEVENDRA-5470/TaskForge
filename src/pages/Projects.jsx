import { useState } from 'react'

const initialProjects = [
  { id: 1, name: 'Platform', description: 'Cloud infrastructure and DevOps', tasks: 12, progress: 72, status: 'Active', color: 'violet' },
  { id: 2, name: 'Product', description: 'TaskForge product development', tasks: 18, progress: 48, status: 'Active', color: 'cyan' },
  { id: 3, name: 'Operations', description: 'Internal operations and documentation', tasks: 8, progress: 91, status: 'Active', color: 'emerald' },
]

const colorMap = {
  violet: { icon: 'from-violet-500/20 to-fuchsia-500/10 text-violet-300', bar: 'from-violet-400 to-fuchsia-400' },
  cyan: { icon: 'from-cyan-500/20 to-blue-500/10 text-cyan-300', bar: 'from-cyan-400 to-blue-400' },
  emerald: { icon: 'from-emerald-500/20 to-cyan-500/10 text-emerald-300', bar: 'from-emerald-400 to-cyan-400' },
}

function Projects() {
  const [projects, setProjects] = useState(initialProjects)

  const addProject = () => {
    const id = Date.now()
    setProjects((current) => [
      ...current,
      {
        id,
        name: `Project ${current.length + 1}`,
        description: 'New TaskForge initiative',
        tasks: 0,
        progress: 0,
        status: 'Active',
        color: 'violet',
      },
    ])
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05050b]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />
        <div className="absolute bottom-[-200px] left-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/8 blur-[150px]" />
      </div>

      <header className="relative z-10 flex h-[78px] items-center justify-between border-b border-white/[0.06] bg-[#07070f]/80 px-6 backdrop-blur-xl sm:px-8">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-600">Workspace / Projects</div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-white">Projects</h1>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">D</div>
      </header>

      <section className="relative z-10 space-y-7 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-violet-400">Project command center</div>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white">Build. Track. Ship.</h2>
            <p className="mt-2 text-sm text-slate-500">Manage active initiatives and delivery progress.</p>
          </div>
          <button onClick={addProject} className="flex w-fit items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:border-violet-300/40 hover:bg-violet-500/20">
            <span className="text-lg">+</span> New project
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const c = colorMap[project.color]
            return (
              <div key={project.id} className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/[0.13]">
                <div className="flex items-start justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-black ${c.icon}`}>{project.name[0]}</div>
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-2.5 py-1 text-[9px] font-bold text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_#34d399]" /> ACTIVE</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{project.name}</h3>
                <p className="mt-1.5 min-h-10 text-sm leading-5 text-slate-500">{project.description}</p>
                <div className="mt-7 flex items-end justify-between">
                  <div><span className="text-[9px] font-bold uppercase tracking-wider text-slate-700">Tasks</span><div className="mt-1 text-lg font-bold text-slate-200">{project.tasks}</div></div>
                  <div className="text-right"><span className="text-[9px] font-bold uppercase tracking-wider text-slate-700">Progress</span><div className="mt-1 text-lg font-bold text-white">{project.progress}%</div></div>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"><div className={`h-full rounded-full bg-gradient-to-r ${c.bar} shadow-[0_0_10px_rgba(139,92,246,.25)]`} style={{ width: `${project.progress}%` }} /></div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Projects