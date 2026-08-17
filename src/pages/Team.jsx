import { useState } from 'react'

const initialMembers = [
  { id: 1, name: 'Dev', role: 'Full Stack / DevOps', email: 'dev@taskforge.local', tasks: 8, status: 'Active', color: 'violet' },
  { id: 2, name: 'Aarav', role: 'Frontend Engineer', email: 'aarav@taskforge.local', tasks: 5, status: 'Active', color: 'cyan' },
  { id: 3, name: 'Maya', role: 'Operations', email: 'maya@taskforge.local', tasks: 3, status: 'Active', color: 'emerald' },
  { id: 4, name: 'Riya', role: 'Product Designer', email: 'riya@taskforge.local', tasks: 6, status: 'Active', color: 'pink' },
]

const gradients = {
  violet: 'from-violet-500 to-fuchsia-500',
  cyan: 'from-cyan-400 to-blue-500',
  emerald: 'from-emerald-400 to-cyan-400',
  pink: 'from-fuchsia-500 to-rose-500',
}

function Team() {
  const [members, setMembers] = useState(initialMembers)

  const addMember = () => {
    const id = Date.now()
    setMembers((current) => [...current, { id, name: `Member ${current.length + 1}`, role: 'New teammate', email: 'new@taskforge.local', tasks: 0, status: 'Active', color: 'violet' }])
  }

  const removeMember = (id) => setMembers((current) => current.filter((member) => member.id !== id))

  const assigned = members.reduce((sum, member) => sum + member.tasks, 0)

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05050b]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-180px] top-[-100px] h-[500px] w-[500px] rounded-full bg-fuchsia-600/8 blur-[150px]" />
        <div className="absolute right-[-150px] bottom-[10%] h-[520px] w-[520px] rounded-full bg-cyan-500/8 blur-[150px]" />
      </div>

      <header className="relative z-10 flex h-[78px] items-center justify-between border-b border-white/[0.06] bg-[#07070f]/80 px-6 backdrop-blur-xl sm:px-8">
        <div><div className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-600">Workspace / Team</div><h1 className="mt-1 text-xl font-bold text-white">Team</h1></div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">D</div>
      </header>

      <section className="relative z-10 space-y-7 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><div className="text-[9px] font-bold uppercase tracking-[0.22em] text-fuchsia-400">People & access</div><h2 className="mt-2 text-3xl font-black tracking-tight text-white">The team behind the ship.</h2><p className="mt-2 text-sm text-slate-500">People, ownership, and workload in one place.</p></div>
          <button onClick={addMember} className="flex w-fit items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:border-violet-300/40 hover:bg-violet-500/20"><span className="text-lg">+</span> Invite member</button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"><div className="text-[9px] font-bold uppercase tracking-[0.18em] text-violet-400">TEAM</div><div className="mt-2 text-3xl font-black text-white">{String(members.length).padStart(2, '0')}</div><p className="mt-1 text-xs text-slate-600">Workspace members</p></div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"><div className="text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-400">ACTIVE</div><div className="mt-2 text-3xl font-black text-white">{String(members.filter((m) => m.status === 'Active').length).padStart(2, '0')}</div><p className="mt-1 text-xs text-slate-600">Currently available</p></div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"><div className="text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-400">WORKLOAD</div><div className="mt-2 text-3xl font-black text-white">{String(assigned).padStart(2, '0')}</div><p className="mt-1 text-xs text-slate-600">Assigned tasks</p></div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <div key={member.id} className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/[0.13]">
              <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${gradients[member.color]} text-sm font-black text-white shadow-[0_0_20px_rgba(139,92,246,.12)]`}>{member.name[0]}</div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-2.5 py-1 text-[9px] font-bold text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_#34d399]" /> ACTIVE</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{member.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{member.role}</p>
              <p className="mt-2 truncate text-xs text-slate-600">{member.email}</p>
              <div className="mt-6 flex items-end justify-between border-t border-white/[0.06] pt-5">
                <div><div className="text-[9px] font-bold uppercase tracking-wider text-slate-700">Assigned tasks</div><div className="mt-1 text-lg font-bold text-slate-200">{member.tasks}</div></div>
                <button onClick={() => removeMember(member.id)} className="rounded-lg border border-white/[0.06] px-3 py-2 text-[10px] font-semibold text-slate-600 transition hover:border-rose-400/20 hover:bg-rose-400/5 hover:text-rose-300">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Team