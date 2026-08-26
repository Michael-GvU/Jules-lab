import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { TaskStatus } from '../types';
import {
  CheckCircle2,
  Clock,
  ListTodo,
  Layers,
  ArrowUpRight,
  Plus,
  FolderKanban,
  AlertCircle,
  Calendar,
} from 'lucide-react';

interface DashboardViewProps {
  onOpenNewTaskModal: () => void;
  onOpenNewProjectModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenNewTaskModal,
  onOpenNewProjectModal,
}) => {
  const {
    tasks,
    projects,
    setActiveView,
    setSelectedProjectId,
    setFilters,
    toggleTaskStatus,
  } = useTaskContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress').length;
  const pendingTasks = tasks.filter((t) => t.status === 'todo').length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Recent 5 tasks sorted by updatedAt descending
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  const handleFilterStatus = (status: TaskStatus | 'all') => {
    setFilters((prev) => ({ ...prev, status }));
    setActiveView('tasks');
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setFilters((prev) => ({ ...prev, projectId }));
    setActiveView('tasks');
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      case 'medium':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'low':
      default:
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Workspace Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Overview of project metrics, active tasks, and recent activity.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenNewProjectModal}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-sm flex items-center space-x-2 transition-all cursor-pointer"
          >
            <FolderKanban className="w-4 h-4 text-slate-400" />
            <span>New Project</span>
          </button>
          <button
            onClick={onOpenNewTaskModal}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm flex items-center space-x-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Tasks */}
        <div
          onClick={() => handleFilterStatus('all')}
          className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-indigo-500/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Tasks
            </span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-white">{totalTasks}</span>
            <span className="text-xs text-indigo-400 font-medium flex items-center gap-0.5">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Pending / Todo */}
        <div
          onClick={() => handleFilterStatus('todo')}
          className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-slate-500 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Pending Todo
            </span>
            <div className="p-2.5 rounded-xl bg-slate-700/50 text-slate-300 group-hover:bg-slate-600 group-hover:text-white transition-all">
              <ListTodo className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-white">{pendingTasks}</span>
            <span className="text-xs text-slate-400 font-medium flex items-center gap-0.5">
              Filter <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* In Progress */}
        <div
          onClick={() => handleFilterStatus('in_progress')}
          className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-amber-500/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400/90">
              In Progress
            </span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-white">{inProgressTasks}</span>
            <span className="text-xs text-amber-400 font-medium flex items-center gap-0.5">
              Filter <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Completed */}
        <div
          onClick={() => handleFilterStatus('completed')}
          className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-emerald-500/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400/90">
              Completed
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-white">{completedTasks}</span>
            <span className="text-xs text-emerald-400 font-medium">{completionRate}% done</span>
          </div>
        </div>
      </div>

      {/* Progress Bar Banner */}
      <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-200">Overall Workspace Completion</span>
          <span className="text-sm font-bold text-indigo-400">{completionRate}%</span>
        </div>
        <div className="w-full bg-slate-700/60 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full transition-all duration-500 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Grid: Projects Overview & Recent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects Summary Cards */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Projects Overview</h2>
            <button
              onClick={() => setActiveView('projects')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              View all
            </button>
          </div>

          <div className="space-y-3">
            {projects.map((proj) => {
              const projTasks = tasks.filter((t) => t.projectId === proj.id);
              const projCompleted = projTasks.filter((t) => t.status === 'completed').length;
              const projRate = projTasks.length > 0 ? Math.round((projCompleted / projTasks.length) * 100) : 0;

              return (
                <div
                  key={proj.id}
                  onClick={() => handleProjectClick(proj.id)}
                  className="p-4 rounded-xl bg-slate-800/70 border border-slate-700/60 hover:border-slate-600 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: proj.color }}
                      />
                      <h3 className="font-semibold text-sm text-white truncate">{proj.name}</h3>
                    </div>
                    <span className="text-xs text-slate-400 flex-shrink-0">
                      {projTasks.length} {projTasks.length === 1 ? 'task' : 'tasks'}
                    </span>
                  </div>

                  {proj.description && (
                    <p className="text-xs text-slate-400 line-clamp-1 mb-3">{proj.description}</p>
                  )}

                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-slate-700/60 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${projRate}%`, backgroundColor: proj.color }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">{projRate}%</span>
                  </div>
                </div>
              );
            })}

            {projects.length === 0 && (
              <div className="p-6 text-center rounded-xl bg-slate-800/40 border border-slate-800 text-slate-400">
                <p className="text-sm">No projects created yet.</p>
                <button
                  onClick={onOpenNewProjectModal}
                  className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  + Create your first project
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity / Tasks List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
            <button
              onClick={() => setActiveView('tasks')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              Manage all tasks
            </button>
          </div>

          <div className="space-y-3">
            {recentTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId);
              const isDone = task.status === 'completed';

              return (
                <div
                  key={task.id}
                  className="p-4 rounded-xl bg-slate-800/70 border border-slate-700/60 hover:border-slate-600 transition-all flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                          : 'bg-slate-700/50 border-slate-600 text-slate-400 hover:text-slate-200'
                      }`}
                      aria-label={`Toggle status for ${task.title}`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>

                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium text-white truncate ${
                          isDone ? 'line-through text-slate-400' : ''
                        }`}
                      >
                        {task.title}
                      </p>

                      <div className="flex items-center space-x-3 mt-1 text-xs text-slate-400">
                        {project ? (
                          <span className="flex items-center space-x-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: project.color }}
                            />
                            <span className="truncate">{project.name}</span>
                          </span>
                        ) : (
                          <span className="text-slate-500">Unassigned</span>
                        )}

                        {task.dueDate && (
                          <span className="flex items-center space-x-1 text-slate-400">
                            <Calendar className="w-3 h-3" />
                            <span>{task.dueDate}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getPriorityBadgeClass(
                        task.priority
                      )}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </div>
              );
            })}

            {recentTasks.length === 0 && (
              <div className="p-8 text-center rounded-xl bg-slate-800/40 border border-slate-800 text-slate-400">
                <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                <p className="text-sm">No tasks in this workspace yet.</p>
                <button
                  onClick={onOpenNewTaskModal}
                  className="mt-3 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-500"
                >
                  Create Task
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
