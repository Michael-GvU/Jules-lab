import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Task, TaskPriority, TaskStatus } from '../types';
import {
  Calendar,
  Clock,
  CheckCircle2,
  ListTodo,
  Edit,
  Trash2,
  GripVertical,
  AlertCircle,
} from 'lucide-react';

interface KanbanBoardViewProps {
  onOpenNewTaskModal?: () => void;
  onEditTask: (task: Task) => void;
}

interface ColumnConfig {
  id: TaskStatus;
  title: string;
  icon: React.ReactNode;
  headerBg: string;
  badgeBg: string;
}

const COLUMNS: ColumnConfig[] = [
  {
    id: 'todo',
    title: 'Todo',
    icon: <ListTodo className="w-4 h-4 text-slate-400" />,
    headerBg: 'border-slate-700/80 bg-slate-800/60',
    badgeBg: 'bg-slate-700/60 text-slate-300',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    icon: <Clock className="w-4 h-4 text-amber-400" />,
    headerBg: 'border-amber-500/30 bg-amber-500/5',
    badgeBg: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  },
  {
    id: 'completed',
    title: 'Done',
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    headerBg: 'border-emerald-500/30 bg-emerald-500/5',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  },
];

export const KanbanBoardView: React.FC<KanbanBoardViewProps> = ({
  onEditTask,
}) => {
  const { filteredTasks, projects, setTaskStatus, deleteTask } = useTaskContext();

  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);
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

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, status: TaskStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== status) {
      setDragOverColumn(status);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>, status: TaskStatus) => {
    // Only clear drag over status if leaving the column container itself
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    if (dragOverColumn === status) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(null);
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      setTaskStatus(taskId, targetStatus);
    }
    setDraggedTaskId(null);
  };

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Grid container for 3 columns: responsive stacked on small screens, 3-col on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          const isTargetColumn = dragOverColumn === col.id;

          return (
            <div
              key={col.id}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={(e) => handleDragLeave(e, col.id)}
              onDrop={(e) => handleDrop(e, col.id)}
              data-testid={`kanban-column-${col.id}`}
              className={`rounded-2xl border transition-colors duration-150 flex flex-col min-h-[500px] p-3 sm:p-4 bg-slate-900/60 ${
                isTargetColumn
                  ? 'border-indigo-500/80 bg-indigo-950/20 ring-2 ring-indigo-500/30'
                  : 'border-slate-800'
              }`}
            >
              {/* Column Header */}
              <div
                className={`flex items-center justify-between p-3 rounded-xl border mb-3 ${col.headerBg}`}
              >
                <div className="flex items-center space-x-2">
                  {col.icon}
                  <h2 className="text-sm font-bold text-white tracking-wide">{col.title}</h2>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${col.badgeBg}`}>
                  {colTasks.length}
                </span>
              </div>

              {/* Task Cards Stack */}
              <div className="flex-1 space-y-3">
                {colTasks.map((task) => {
                  const project = projects.find((p) => p.id === task.projectId);
                  const isBeingDragged = draggedTaskId === task.id;

                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      onDragEnd={handleDragEnd}
                      data-testid={`kanban-card-${task.id}`}
                      tabIndex={0}
                      className={`p-4 rounded-xl bg-slate-800/90 border transition-all shadow-sm group hover:shadow-md cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        isBeingDragged
                          ? 'opacity-40 border-indigo-500/50 scale-[0.98]'
                          : 'border-slate-700/70 hover:border-slate-600'
                      }`}
                    >
                      {/* Top Bar: Title & Drag Indicator */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center space-x-1.5 flex-1 min-w-0">
                          <GripVertical className="w-4 h-4 text-slate-500 group-hover:text-slate-400 flex-shrink-0 cursor-grab" />
                          <h3 className="text-sm font-semibold text-white truncate group-hover:text-indigo-200 transition-colors">
                            {task.title}
                          </h3>
                        </div>
                      </div>

                      {/* Description preview */}
                      {task.description && (
                        <p className="text-xs text-slate-400 line-clamp-2 mb-3 pl-5">
                          {task.description}
                        </p>
                      )}

                      {/* Task Meta Attributes */}
                      <div className="space-y-2.5 pt-1 border-t border-slate-700/50">
                        <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                          {/* Priority Badge */}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getPriorityBadgeClass(
                              task.priority
                            )}`}
                          >
                            {task.priority}
                          </span>

                          {/* Due Date */}
                          {task.dueDate && (
                            <span className="flex items-center space-x-1 text-slate-400 text-[11px]">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              <span>{task.dueDate}</span>
                            </span>
                          )}
                        </div>

                        {/* Project Tag & Status Control */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          {project ? (
                            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-700/50 border border-slate-600/50 text-[11px] text-slate-300 max-w-[130px] truncate">
                              <span
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: project.color }}
                              />
                              <span className="truncate">{project.name}</span>
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-500 italic">Unassigned</span>
                          )}

                          {/* Accessible Status Selector Control */}
                          <div className="flex items-center space-x-1">
                            <label
                              htmlFor={`status-select-${task.id}`}
                              className="sr-only"
                            >
                              Status for {task.title}
                            </label>
                            <select
                              id={`status-select-${task.id}`}
                              value={task.status}
                              onChange={(e) => setTaskStatus(task.id, e.target.value as TaskStatus)}
                              aria-label={`Change status for ${task.title}`}
                              className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer font-medium"
                            >
                              <option value="todo">Todo</option>
                              <option value="in_progress">In Progress</option>
                              <option value="completed">Done</option>
                            </select>
                          </div>
                        </div>

                        {/* Edit & Delete Action Buttons */}
                        <div className="flex items-center justify-end space-x-1 pt-1">
                          <button
                            onClick={() => onEditTask(task)}
                            className="p-1.5 rounded-lg bg-slate-700/40 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Task"
                            aria-label={`Edit task ${task.title}`}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setTaskToDelete(task)}
                            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors cursor-pointer"
                            title="Delete Task"
                            aria-label={`Delete task ${task.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Empty State per Column */}
                {colTasks.length === 0 && (
                  <div className="h-32 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-4 text-center text-slate-500">
                    <p className="text-xs font-medium">No tasks in {col.title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Drag a task here or update task status
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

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
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-all shadow-md shadow-rose-600/20 active:scale-95 cursor-pointer"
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
