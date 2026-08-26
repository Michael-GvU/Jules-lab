import { describe, it, expect, beforeEach } from 'vitest';
import { storageService } from '../services/storageService';
import { INITIAL_PROJECTS, INITIAL_TASKS } from '../services/seedData';
import { Project, Task } from '../types';

describe('storageService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes with seed data when empty', () => {
    const { tasks, projects } = storageService.initializeStorage();
    expect(projects.length).toBe(INITIAL_PROJECTS.length);
    expect(tasks.length).toBe(INITIAL_TASKS.length);
  });

  it('persists and retrieves updated tasks and projects', () => {
    storageService.initializeStorage();

    const customTask: Task = {
      id: 'custom-1',
      title: 'Persistent Task Test',
      status: 'todo',
      priority: 'high',
      projectId: null,
      dueDate: '2026-12-31',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    storageService.saveTasks([customTask]);
    const retrievedTasks = storageService.getTasks();
    expect(retrievedTasks).toHaveLength(1);
    expect(retrievedTasks[0].title).toBe('Persistent Task Test');

    const customProject: Project = {
      id: 'proj-custom',
      name: 'Persistent Project',
      color: '#6366f1',
      createdAt: new Date().toISOString(),
    };

    storageService.saveProjects([customProject]);
    const retrievedProjects = storageService.getProjects();
    expect(retrievedProjects).toHaveLength(1);
    expect(retrievedProjects[0].name).toBe('Persistent Project');
  });

  it('handles corrupted/malformed non-array data gracefully', () => {
    localStorage.setItem('jules_lab_tasks_v1', JSON.stringify({ invalid: 'object' }));
    localStorage.setItem('jules_lab_projects_v1', 'not-valid-json');

    const tasks = storageService.getTasks();
    const projects = storageService.getProjects();

    expect(tasks).toEqual([]);
    expect(projects).toEqual([]);
  });
});
