import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Task, TaskPriority, TaskStatus, SortField, SortDirection } from '../types';
import { KanbanBoardView } from './KanbanBoardView';
import {
  Search,
  Filter,
  ArrowUpDown,
  CheckCircle2,
  Trash2,
  Edit,
  Plus,
  Calendar,
  Sparkles,
  AlertCircle,
  XCircle,
  LayoutList,
  Kanban,
} from 'lucide-react';

interface TasksViewProps {
  onOpenNewTaskModal: () => void;
  onEditTask: (task: Task) => void;
  initialMode?: 'list' | 'board';
}

export const TasksView: React.FC<TasksViewProps> = ({
  onOpenNewTaskModal,
  onEditTask,
  initialMode = 'list',
}) => {
  const {
    filteredTasks,
    projects,
    filters,
    setFilters,
    sort,
    setSort,
    resetFilters,
    toggleTaskStatus,
    setTaskStatus,
    deleteTask,
  } = useTaskContext();

  const [viewMode, setViewMode] = useState<'list' | 'board'>(initialMode);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const getPriorityBadgeClass = (priority: TaskPriority) => {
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

  const getStatusBadgeClass = (status: TaskStatus) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'in_progress':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'todo':
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600/50';
    }
  };

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.projectId !== 'all';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {viewMode === 'board' ? 'Kanban Board' : 'Task List'}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {viewMode === 'board'
              ? 'Visualize work, drag tasks across columns, and update progress.'
              : 'Search, filter, organize, and manage your tasks.'}
          </p>
        </div>
        <div className="flex items-center space-x-3 self-start sm:self-auto">
          {/* View Switcher: List vs Board */}
          <div className="p-1 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center space-x-1">
            <button
              onClick={() => setViewMode('list')}
              aria-label="List View"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('board')}
              aria-label="Board View"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                viewMode === 'board'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Board</span>
            </button>
          </div>

          <button
            onClick={onOpenNewTaskModal}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-4">
        {/* Search & Reset */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {filters.search && (
              <button
                onClick={() => setFilters((prev) => ({ ...prev, search: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search filter"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="px-3.5 py-2.5 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5 text-slate-400" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Dropdowns: Status, Priority, Project, Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-slate-700/50">
          {/* Status Filter */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" /> Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value as any }))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Statuses</option>
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" /> Priority
            </label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value as any }))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>

          {/* Project Filter */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" /> Project
            </label>
            <select
              value={filters.projectId}
              onChange={(e) => setFilters((prev) => ({ ...prev, projectId: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Projects</option>
              <option value="unassigned">Unassigned Tasks</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Control */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <ArrowUpDown className="w-3 h-3 text-slate-400" /> Sort By
            </label>
            <div className="flex space-x-1">
              <select
                value={sort.field}
                onChange={(e) => setSort((prev) => ({ ...prev, field: e.target.value as SortField }))}
                className="w-full px-2 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
                <option value="title">Title</option>
                <option value="createdAt">Date Created</option>
              </select>
              <button
                onClick={() =>
                  setSort((prev) => ({
                    ...prev,
                    direction: (prev.direction === 'asc' ? 'desc' : 'asc') as SortDirection,
                  }))
                }
                className="px-2 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold uppercase"
                title={`Sort ${sort.direction === 'asc' ? 'Descending' : 'Ascending'}`}
              >
                {sort.direction === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Board or List Content */}
      {viewMode === 'board' ? (
        <KanbanBoardView
          onOpenNewTaskModal={onOpenNewTaskModal}
          onEditTask={onEditTask}
        />
      ) : (
        /* Task List */
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const project = projects.find((p) => p.id === task.projectId);
            const isDone = task.status === 'completed';

            return (
              <div
                key={task.id}
                className={`p-4 sm:p-5 rounded-2xl bg-slate-800/70 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDone ? 'border-slate-800 opacity-80' : 'border-slate-700/60 hover:border-slate-600'
                }`}
              >
                {/* Task Title & Meta */}
                <div className="flex items-start space-x-3.5 min-w-0 flex-1">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    className={`mt-0.5 p-1.5 rounded-lg border transition-colors cursor-pointer flex-shrink-0 ${
                      isDone
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                        : 'bg-slate-700/50 border-slate-600 text-slate-400 hover:text-slate-200'
                    }`}
                    aria-label={`Mark task ${task.title} as ${isDone ? 'incomplete' : 'complete'}`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <h3
                        className={`text-base font-semibold text-white truncate ${
                          isDone ? 'line-through text-slate-400' : ''
                        }`}
                      >
                        {task.title}
                      </h3>
                    </div>

                    {task.description && (
                      <p className="text-xs text-slate-400 line-clamp-2">{task.description}</p>
                    )}

                    <div className="flex items-center space-x-3 pt-1 text-xs text-slate-400 flex-wrap gap-y-1">
                      {/* Status dropdown selector */}
                      <select
                        value={task.status}
                        onChange={(e) => setTaskStatus(task.id, e.target.value as TaskStatus)}
                        aria-label={`Status for ${task.title}`}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${getStatusBadgeClass(
                          task.status
                        )} bg-slate-900/60 cursor-pointer focus:outline-none`}
                      >
                        <option value="todo">Todo</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>

                      {/* Priority badge */}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border uppercase tracking-wider ${getPriorityBadgeClass(
                          task.priority
                        )}`}
                      >
                        {task.priority}
                      </span>

                      {/* Project tag */}
                      {project ? (
                        <span className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-700/40 border border-slate-600/40 text-[11px] text-slate-300">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: project.color }}
                          />
                          <span className="truncate max-w-[120px]">{project.name}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500 italic">Unassigned</span>
                      )}

                      {/* Due date */}
                      {task.dueDate && (
                        <span className="flex items-center space-x-1 text-slate-400 text-[11px]">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{task.dueDate}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 self-end sm:self-center flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-700/50 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => onEditTask(task)}
                    className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Edit Task"
                    aria-label={`Edit task ${task.title}`}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setTaskToDelete(task)}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/20 transition-colors cursor-pointer"
                    title="Delete Task"
                    aria-label={`Delete task ${task.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {filteredTasks.length === 0 && (
            <div className="p-12 text-center rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
              <Sparkles className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-semibold text-slate-300">No tasks found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No tasks matched your current search or filter criteria. Try adjusting your filters or create a new task.
              </p>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="mt-2 px-4 py-2 rounded-xl bg-slate-700 text-slate-200 text-xs font-medium hover:bg-slate-600"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Delete Task Confirmation Modal */}
      {taskToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center space-x-3 text-rose-400">
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Task</h3>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Are you sure you want to delete <span className="font-semibold text-white">"{taskToDelete.title}"</span>? This action cannot be undone.
            </p>

            <div className="pt-2 flex items-center justify-end space-x-3">
              <button
                onClick={() => setTaskToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-all shadow-md shadow-rose-600/20 active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
