import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { LayoutDashboard, FolderKanban, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveView } = useTaskContext();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Jules Lab
          </span>
        </div>
        <button
          onClick={() => setActiveView('dashboard')}
          className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-md hover:shadow-indigo-500/20 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
          aria-label="Open Workspace"
        >
          Open Workspace
        </button>
      </header>

      {/* Main Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Next-Generation Task Management</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl">
          Streamline your workflow with <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">precision & ease</span>.
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
          Jules Lab is a modern, high-performance task management application built for clarity, speed, and privacy-first local persistence.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button
            onClick={() => setActiveView('dashboard')}
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
            aria-label="Open Workspace"
          >
            <span>Open Workspace</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveView('tasks')}
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/60 font-semibold text-base transition-all hover:border-slate-600 active:scale-95 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
            aria-label="View All Tasks"
          >
            <span>Explore Task List</span>
          </button>
        </div>

        {/* Highlights Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left w-full">
          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/50 backdrop-blur-sm shadow-sm hover:border-slate-600 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-400">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Comprehensive Dashboard</h3>
            <p className="text-sm text-slate-400">
              Real-time metric summary cards, recent activity, and project completion tracking at a glance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/50 backdrop-blur-sm shadow-sm hover:border-slate-600 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
              <FolderKanban className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Projects & Organization</h3>
            <p className="text-sm text-slate-400">
              Group tasks into projects with custom color tags. Filter, sort, and search with instant UI feedback.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/50 backdrop-blur-sm shadow-sm hover:border-slate-600 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Zero Latency Persistence</h3>
            <p className="text-sm text-slate-400">
              Local storage abstraction guarantees zero data loss on browser refresh without relying on external services.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Jules Lab. Polished Full-Stack Task Workspace.</p>
      </footer>
    </div>
  );
};
