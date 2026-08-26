import { Project, Task } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Frontend Redesign',
    description: 'Modernizing the SaaS user interface and responsive layouts.',
    color: '#6366f1', // Indigo
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'proj-2',
    name: 'Core Platform',
    description: 'Core application logic, persistence abstractions, and test suites.',
    color: '#10b981', // Emerald
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'proj-3',
    name: 'User Onboarding',
    description: 'Improving landing page experience and workspace navigation.',
    color: '#f59e0b', // Amber
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const nextWeek = new Date(today);
nextWeek.setDate(today.getDate() + 7);
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Implement LocalStorage Abstraction',
    description: 'Create a robust storage layer with error handling and reactive state integration.',
    status: 'completed',
    priority: 'high',
    projectId: 'proj-2',
    dueDate: yesterday.toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Design Dashboard Metrics & Quick Actions',
    description: 'Build total/in-progress summary cards and recent task list component.',
    status: 'in_progress',
    priority: 'high',
    projectId: 'proj-1',
    dueDate: today.toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'task-3',
    title: 'Audit Accessibility & Focus Indicators',
    description: 'Ensure semantic HTML, contrast ratios, and keyboard navigation compliance.',
    status: 'todo',
    priority: 'medium',
    projectId: 'proj-1',
    dueDate: tomorrow.toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'task-4',
    title: 'Polish Mobile Responsive Drawer & Navigation',
    description: 'Test layout on 375px, 390px, 768px, and desktop viewport sizes.',
    status: 'todo',
    priority: 'medium',
    projectId: 'proj-3',
    dueDate: nextWeek.toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'task-5',
    title: 'Setup Automated Vitest & Playwright Tests',
    description: 'Write test suite for task management, project deletion behavior, and UI flows.',
    status: 'in_progress',
    priority: 'high',
    projectId: 'proj-2',
    dueDate: nextWeek.toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
