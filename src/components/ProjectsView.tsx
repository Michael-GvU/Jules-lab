import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Project } from '../types';
import {
  FolderKanban,
  Plus,
  Trash2,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ListTodo,
} from 'lucide-react';

interface ProjectsViewProps {
  onOpenNewProjectModal: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onOpenNewProjectModal }) => {
  const { projects, tasks, deleteProject, setSelectedProjectId, setFilters, setActiveView } =
    useTaskContext();

  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setFilters((prev) => ({ ...prev, projectId }));
    setActiveView('tasks');
  };

  const handleConfirmDelete = () => {
    if (projectToDelete) {
      deleteProject(projectToDelete.id);
      setProjectToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Projects</h1>
          <p className="text-sm text-slate-400 mt-1">
            Group, organize, and track task progress by projects.
          </p>
        </div>
        <button
          onClick={onOpenNewProjectModal}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => {
          const projTasks = tasks.filter((t) => t.projectId === proj.id);
          const totalCount = projTasks.length;
          const completedCount = projTasks.filter((t) => t.status === 'completed').length;
          const inProgressCount = projTasks.filter((t) => t.status === 'in_progress').length;
          const todoCount = projTasks.filter((t) => t.status === 'todo').length;

          const progressRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

          return (
            <div
              key={proj.id}
              className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between space-y-5 shadow-sm group"
            >
              {/* Card Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: proj.color }}
                    />
                    <h2 className="text-lg font-bold text-white truncate">{proj.name}</h2>
                  </div>
                  <button
                    onClick={() => setProjectToDelete(proj)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Project"
                    aria-label={`Delete project ${proj.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {proj.description && (
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">Completion</span>
                  <span className="font-bold text-indigo-400">{progressRate}%</span>
                </div>
                <div className="w-full bg-slate-700/60 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressRate}%`, backgroundColor: proj.color }}
                  />
                </div>
              </div>

              {/* Task Counts Summary */}
              <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs">
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-500 block flex items-center justify-center gap-1">
                    <ListTodo className="w-3 h-3 text-slate-400" /> Todo
                  </span>
                  <span className="text-sm font-bold text-slate-200 mt-0.5 block">{todoCount}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-amber-500/80 block flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" /> Doing
                  </span>
                  <span className="text-sm font-bold text-slate-200 mt-0.5 block">{inProgressCount}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-emerald-500/80 block flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Done
                  </span>
                  <span className="text-sm font-bold text-slate-200 mt-0.5 block">{completedCount}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleProjectSelect(proj.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-700/60 hover:bg-indigo-600 text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer group-hover:bg-indigo-600 group-hover:text-white"
              >
                <span>View {totalCount} {totalCount === 1 ? 'Task' : 'Tasks'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}

        {projects.length === 0 && (
          <div className="col-span-full p-12 text-center rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
            <FolderKanban className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="text-base font-semibold text-slate-300">No projects yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Projects help organize your tasks into focused workflows.
            </p>
            <button
              onClick={onOpenNewProjectModal}
              className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
            >
              + Create your first project
            </button>
          </div>
        )}
      </div>

      {/* Safe Project Deletion Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center space-x-3 text-amber-400">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Project</h3>
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                Are you sure you want to delete the project <span className="font-semibold text-white">"{projectToDelete.name}"</span>?
              </p>
              <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-200 font-medium space-y-1">
                <p className="font-semibold text-indigo-300">Safe Deletion Policy:</p>
                <p>
                  Deleting this project will <strong>NOT delete</strong> its assigned tasks. All tasks will remain in your workspace and become <strong>Unassigned</strong>.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end space-x-3">
              <button
                onClick={() => setProjectToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-all shadow-md shadow-rose-600/20 active:scale-95"
              >
                Confirm Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
