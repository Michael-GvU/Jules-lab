import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Project, Task, TaskFilterOptions, TaskSortOptions, ViewMode, TaskStatus, TaskPriority } from '../types';
import { storageService } from '../services/storageService';

interface TaskContextType {
  // Navigation
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;

  // Domain state
  tasks: Task[];
  projects: Project[];

  // Filtering & Sorting
  filters: TaskFilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<TaskFilterOptions>>;
  sort: TaskSortOptions;
  setSort: React.Dispatch<React.SetStateAction<TaskSortOptions>>;
  resetFilters: () => void;
  filteredTasks: Task[];

  // Task Actions
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Task;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  setTaskStatus: (id: string, status: TaskStatus) => void;

  // Project Actions
  createProject: (project: Omit<Project, 'id' | 'createdAt'>) => Project;
  deleteProject: (id: string) => void;

  // Storage Utilities
  resetAllData: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const DEFAULT_FILTERS: TaskFilterOptions = {
  search: '',
  status: 'all',
  priority: 'all',
  projectId: 'all',
};

const DEFAULT_SORT: TaskSortOptions = {
  field: 'dueDate',
  direction: 'asc',
};

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ViewMode>('landing');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  const [filters, setFilters] = useState<TaskFilterOptions>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<TaskSortOptions>(DEFAULT_SORT);

  // Initialize storage
  useEffect(() => {
    const { tasks: loadedTasks, projects: loadedProjects } = storageService.initializeStorage();
    setTasks(loadedTasks);
    setProjects(loadedProjects);
  }, []);

  // Sync tasks to local storage
  const updateTasksState = (newTasks: Task[]) => {
    setTasks(newTasks);
    storageService.saveTasks(newTasks);
  };

  // Sync projects to local storage
  const updateProjectsState = (newProjects: Project[]) => {
    setProjects(newProjects);
    storageService.saveProjects(newProjects);
  };

  // Task Handlers
  const createTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now,
      updatedAt: now,
    };
    updateTasksState([newTask, ...tasks]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    const updated = tasks.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
      return t;
    });
    updateTasksState(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    updateTasksState(updated);
  };

  const toggleTaskStatus = (id: string) => {
    const updated = tasks.map((t) => {
      if (t.id === id) {
        const nextStatus: TaskStatus = t.status === 'completed' ? 'todo' : 'completed';
        return {
          ...t,
          status: nextStatus,
          updatedAt: new Date().toISOString(),
        };
      }
      return t;
    });
    updateTasksState(updated);
  };

  const setTaskStatus = (id: string, status: TaskStatus) => {
    updateTask(id, { status });
  };

  // Project Handlers
  const createProject = (projectData: Omit<Project, 'id' | 'createdAt'>): Project => {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    updateProjectsState([...projects, newProject]);
    return newProject;
  };

  /**
   * Safe project deletion rules:
   * When a project is deleted:
   * - Do NOT delete any tasks associated with that project.
   * - Remove the project association from those tasks (projectId = null).
   * - The tasks remain available in the task list.
   * - If the deleted project was actively filtered, reset filter to 'all'.
   */
  const deleteProject = (id: string) => {
    // 1. Remove project
    const nextProjects = projects.filter((p) => p.id !== id);
    updateProjectsState(nextProjects);

    // 2. Unassign tasks previously associated with this project
    const nextTasks = tasks.map((t) => {
      if (t.projectId === id) {
        return {
          ...t,
          projectId: null,
          updatedAt: new Date().toISOString(),
        };
      }
      return t;
    });
    updateTasksState(nextTasks);

    // Clear selection & reset filter if needed
    if (selectedProjectId === id) {
      setSelectedProjectId(null);
    }
    if (filters.projectId === id) {
      setFilters((prev) => ({ ...prev, projectId: 'all' }));
    }
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const resetAllData = () => {
    const { tasks: resetTasks, projects: resetProjects } = storageService.resetToDefaults();
    setTasks(resetTasks);
    setProjects(resetProjects);
    setSelectedProjectId(null);
    setFilters(DEFAULT_FILTERS);
  };

  // Filtered & Sorted Tasks Computation
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        // Search
        if (filters.search) {
          const query = filters.search.toLowerCase();
          const titleMatch = task.title.toLowerCase().includes(query);
          const descMatch = task.description?.toLowerCase().includes(query) ?? false;
          if (!titleMatch && !descMatch) return false;
        }

        // Status Filter
        if (filters.status !== 'all' && task.status !== filters.status) {
          return false;
        }

        // Priority Filter
        if (filters.priority !== 'all' && task.priority !== filters.priority) {
          return false;
        }

        // Project Filter (Supports 'unassigned')
        if (filters.projectId !== 'all') {
          if (filters.projectId === 'unassigned') {
            if (task.projectId !== null) return false;
          } else if (task.projectId !== filters.projectId) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        const { field, direction } = sort;
        const multiplier = direction === 'asc' ? 1 : -1;

        if (field === 'title') {
          return multiplier * a.title.localeCompare(b.title);
        }

        if (field === 'priority') {
          const priorityWeight: Record<TaskPriority, number> = { low: 1, medium: 2, high: 3 };
          return multiplier * (priorityWeight[a.priority] - priorityWeight[b.priority]);
        }

        if (field === 'dueDate') {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1; // Always place tasks with no due date at the end
          if (!b.dueDate) return -1;
          return multiplier * a.dueDate.localeCompare(b.dueDate);
        }

        if (field === 'createdAt') {
          return multiplier * a.createdAt.localeCompare(b.createdAt);
        }

        return 0;
      });
  }, [tasks, filters, sort]);

  return (
    <TaskContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedProjectId,
        setSelectedProjectId,
        tasks,
        projects,
        filters,
        setFilters,
        sort,
        setSort,
        resetFilters,
        filteredTasks,
        createTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        setTaskStatus,
        createProject,
        deleteProject,
        resetAllData,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};
