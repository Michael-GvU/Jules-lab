import { Project, Task } from '../types';
import { INITIAL_PROJECTS, INITIAL_TASKS } from './seedData';

const STORAGE_KEYS = {
  TASKS: 'jules_lab_tasks_v1',
  PROJECTS: 'jules_lab_projects_v1',
  INITIALIZED: 'jules_lab_init_v1',
};

class StorageService {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  public initializeStorage(): { tasks: Task[]; projects: Project[] } {
    if (!this.isBrowser()) {
      return { tasks: INITIAL_TASKS, projects: INITIAL_PROJECTS };
    }

    try {
      const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
      if (!isInitialized) {
        this.saveProjects(INITIAL_PROJECTS);
        this.saveTasks(INITIAL_TASKS);
        localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
        return { tasks: INITIAL_TASKS, projects: INITIAL_PROJECTS };
      }

      const tasks = this.getTasks();
      const projects = this.getProjects();
      return { tasks, projects };
    } catch (e) {
      console.error('Failed to initialize local storage:', e);
      return { tasks: INITIAL_TASKS, projects: INITIAL_PROJECTS };
    }
  }

  public getTasks(): Task[] {
    if (!this.isBrowser()) return INITIAL_TASKS;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Error reading tasks from localStorage:', e);
      return [];
    }
  }

  public saveTasks(tasks: Task[]): void {
    if (!this.isBrowser()) return;
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (e) {
      console.error('Error saving tasks to localStorage:', e);
    }
  }

  public getProjects(): Project[] {
    if (!this.isBrowser()) return INITIAL_PROJECTS;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Error reading projects from localStorage:', e);
      return [];
    }
  }

  public saveProjects(projects: Project[]): void {
    if (!this.isBrowser()) return;
    try {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (e) {
      console.error('Error saving projects to localStorage:', e);
    }
  }

  public resetToDefaults(): { tasks: Task[]; projects: Project[] } {
    if (this.isBrowser()) {
      try {
        localStorage.removeItem(STORAGE_KEYS.TASKS);
        localStorage.removeItem(STORAGE_KEYS.PROJECTS);
        localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
      } catch (e) {
        console.error('Error resetting storage:', e);
      }
    }
    return this.initializeStorage();
  }
}

export const storageService = new StorageService();
