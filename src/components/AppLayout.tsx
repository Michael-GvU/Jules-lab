import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { ViewMode } from '../types';
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Sparkles,
  Plus,
  Menu,
  X,
  RotateCcw,
  Home,
} from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  onOpenNewTaskModal: () => void;
  onOpenNewProjectModal: () => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  onOpenNewTaskModal,
  onOpenNewProjectModal,
}) => {
  const { activeView, setActiveView, projects, setFilters, setSelectedProjectId, resetAllData } =
    useTaskContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { view: ViewMode; label: string; icon: React.ReactNode }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { view: 'tasks', label: 'All Tasks', icon: <CheckSquare className="w-5 h-5" /> },
    { view: 'board', label: 'Board View', icon: <FolderKanban className="w-5 h-5" /> },
    { view: 'projects', label: 'Projects', icon: <FolderKanban className="w-5 h-5" /> },
  ];

  const handleNavClick = (view: ViewMode) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setFilters((prev) => ({ ...prev, projectId }));
    setActiveView('tasks');
    setMobileMenuOpen(false);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all tasks and projects to default initial state?')) {
      resetAllData();
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg text-white">Jules Lab</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenNewTaskModal}
            className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center space-x-1"
            aria-label="New Task"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Task</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-slate-950 border-r border-slate-800/80 z-20">
        <div className="p-5 flex items-center justify-between border-b border-slate-800/80">
          <div
            onClick={() => setActiveView('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
            title="Go to Landing Page"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">
              Jules Lab
            </span>
          </div>
        </div>

        {/* Quick Action Button */}
        <div className="p-4 space-y-2">
          <button
            onClick={onOpenNewTaskModal}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/20 transition-all active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-3 pt-2 pb-1">
            Menu
          </div>
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 px-3 pb-1 flex items-center justify-between">
            <span>Projects</span>
            <button
              onClick={onOpenNewProjectModal}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200"
              title="Add New Project"
              aria-label="Add New Project"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1">
            {projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => handleProjectClick(proj.id)}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors group"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: proj.color }}
                />
                <span className="truncate flex-1 text-left">{proj.name}</span>
              </button>
            ))}
            {projects.length === 0 && (
              <p className="text-xs text-slate-500 px-3 py-2 italic">No projects yet</p>
            )}
          </div>
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-800/80 space-y-1">
          <button
            onClick={() => setActiveView('landing')}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors"
          >
            <Home className="w-4 h-4 text-slate-400" />
            <span>Landing Page</span>
          </button>
          <button
            onClick={handleResetData}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition-colors"
            title="Reset storage to default sample data"
          >
            <RotateCcw className="w-4 h-4 text-rose-400" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm flex flex-col">
          <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center justify-between">
            <span className="font-bold text-white">Menu Navigation</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-slate-400 hover:text-white"
              aria-label="Close Navigation"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-900">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeView === item.view
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                <span>Projects</span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenNewProjectModal();
                  }}
                  className="text-indigo-400 hover:text-indigo-300 text-xs font-normal"
                >
                  + Add Project
                </button>
              </div>
              <div className="space-y-1">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => handleProjectClick(proj.id)}
                    className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
                  >
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: proj.color }}
                    />
                    <span className="truncate">{proj.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setActiveView('landing');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 bg-slate-800/50"
              >
                <Home className="w-5 h-5" />
                <span>Return to Landing Page</span>
              </button>
              <button
                onClick={handleResetData}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 bg-rose-950/20 border border-rose-900/30"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset Demo Data</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
      </div>
    </div>
  );
};
