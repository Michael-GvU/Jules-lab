import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { storageService } from '../services/storageService';

describe('Kanban Board Workflows & Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. Tasks are placed in the correct column based on status', async () => {
    render(<App />);

    // Open Workspace
    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    // Navigate to Board View
    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    // Verify Board view header
    expect(screen.getByRole('heading', { level: 1, name: /Kanban Board/i })).toBeInTheDocument();

    const todoCol = screen.getByTestId('kanban-column-todo');
    const inProgressCol = screen.getByTestId('kanban-column-in_progress');
    const doneCol = screen.getByTestId('kanban-column-completed');

    expect(within(todoCol).getByText('Audit Accessibility & Focus Indicators')).toBeInTheDocument();
    expect(within(inProgressCol).getByText('Design Dashboard Metrics & Quick Actions')).toBeInTheDocument();
    expect(within(doneCol).getByText('Implement LocalStorage Abstraction')).toBeInTheDocument();
  });

  it('2. Moving a task via accessible status control updates its status and column', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    const taskTitle = 'Audit Accessibility & Focus Indicators';
    const statusSelect = screen.getByRole('combobox', { name: new RegExp(`Change status for ${taskTitle}`, 'i') });

    expect(statusSelect).toHaveValue('todo');

    // Change status from todo -> in_progress
    await userEvent.selectOptions(statusSelect, 'in_progress');

    const inProgressCol = screen.getByTestId('kanban-column-in_progress');
    expect(within(inProgressCol).getByText(taskTitle)).toBeInTheDocument();

    const todoCol = screen.getByTestId('kanban-column-todo');
    expect(within(todoCol).queryByText(taskTitle)).not.toBeInTheDocument();
  });

  it('3. Status change persists in LocalStorage', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    const taskTitle = 'Audit Accessibility & Focus Indicators';
    const statusSelect = screen.getByRole('combobox', { name: new RegExp(`Change status for ${taskTitle}`, 'i') });
    await userEvent.selectOptions(statusSelect, 'in_progress');

    // Verify stored tasks in localStorage
    const stored = storageService.getTasks();
    const task = stored.find((t) => t.title === taskTitle);
    expect(task?.status).toBe('in_progress');
  });

  it('4. Moving a task does not change its project assignment', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    const storedBefore = storageService.getTasks();
    const taskBefore = storedBefore.find((t) => t.title === 'Audit Accessibility & Focus Indicators');
    const originalProjectId = taskBefore?.projectId;

    const statusSelect = screen.getByRole('combobox', { name: /Change status for Audit Accessibility & Focus Indicators/i });
    await userEvent.selectOptions(statusSelect, 'completed');

    const storedAfter = storageService.getTasks();
    const taskAfter = storedAfter.find((t) => t.title === 'Audit Accessibility & Focus Indicators');
    expect(taskAfter?.projectId).toBe(originalProjectId);
  });

  it('5. Dashboard metrics update after a status change in Board View', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    // Go to Board view and move task to completed
    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    const statusSelect = screen.getByRole('combobox', { name: /Change status for Audit Accessibility & Focus Indicators/i });
    await userEvent.selectOptions(statusSelect, 'completed');

    // Go to Dashboard
    const navDashBtn = screen.getAllByRole('button', { name: /Dashboard/i })[0];
    await userEvent.click(navDashBtn);

    // Initial seed has 5 tasks: 1 completed, 2 in_progress, 2 todo.
    // Moving 1 to completed -> 2 completed out of 5 = 40%
    expect(screen.getByText('40%')).toBeInTheDocument();
  });

  it('6. Existing List view reflects board status changes', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    // Go to Board view
    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    const taskTitle = 'Audit Accessibility & Focus Indicators';
    const statusSelect = screen.getByRole('combobox', { name: new RegExp(`Change status for ${taskTitle}`, 'i') });
    await userEvent.selectOptions(statusSelect, 'in_progress');

    // Switch to List View using header switcher
    const listToggleBtn = screen.getByRole('button', { name: /List View/i });
    await userEvent.click(listToggleBtn);

    const listStatusSelect = screen.getByRole('combobox', { name: new RegExp(`Status for ${taskTitle}`, 'i') });
    expect(listStatusSelect).toHaveValue('in_progress');
  });

  it('7. Search and filtering work correctly on the Board View', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navBoardBtn = screen.getAllByRole('button', { name: /Board View/i })[0];
    await userEvent.click(navBoardBtn);

    // Search filter
    const searchInput = screen.getByPlaceholderText(/Search tasks by title or description/i);
    await userEvent.type(searchInput, 'Dashboard');

    // Only 'Design Dashboard Metrics & Quick Actions' should appear in in_progress
    const inProgressCol = screen.getByTestId('kanban-column-in_progress');
    expect(within(inProgressCol).getByText('Design Dashboard Metrics & Quick Actions')).toBeInTheDocument();

    const todoCol = screen.getByTestId('kanban-column-todo');
    expect(within(todoCol).queryByText('Audit Accessibility & Focus Indicators')).not.toBeInTheDocument();
  });
});
