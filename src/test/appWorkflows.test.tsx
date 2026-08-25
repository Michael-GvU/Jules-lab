import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Jules Lab Core Workflows & Logic', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. Navigates from Landing Page to Dashboard using "Open Workspace"', async () => {
    render(<App />);

    expect(screen.getByText(/Streamline your workflow with/i)).toBeInTheDocument();

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    expect(screen.getByText(/Workspace Dashboard/i)).toBeInTheDocument();
  });

  it('2. Creates a new task and displays it in the Task List', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const newTaskBtn = screen.getAllByRole('button', { name: /New Task/i })[0];
    await userEvent.click(newTaskBtn);

    const titleInput = screen.getByLabelText(/Task Title/i);
    await userEvent.type(titleInput, 'Unique Integration Task');

    const descInput = screen.getByLabelText(/Description/i);
    await userEvent.type(descInput, 'Testing full task creation flow.');

    const submitBtn = screen.getByRole('button', { name: /^Create Task$/i });
    await userEvent.click(submitBtn);

    expect(screen.getByText('Unique Integration Task')).toBeInTheDocument();
  });

  it('3. Completes and incompletes a task', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navTaskBtn = screen.getAllByRole('button', { name: /All Tasks/i })[0];
    await userEvent.click(navTaskBtn);

    const toggleBtns = screen.getAllByRole('button', { name: /Mark task/i });
    const initialLabel = toggleBtns[0].getAttribute('aria-label');

    await userEvent.click(toggleBtns[0]);

    const updatedToggleBtns = screen.getAllByRole('button', { name: /Mark task/i });
    expect(updatedToggleBtns[0].getAttribute('aria-label')).not.toBe(initialLabel);
  });

  it('4. Deletes a task after confirmation', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navTaskBtn = screen.getAllByRole('button', { name: /All Tasks/i })[0];
    await userEvent.click(navTaskBtn);

    const taskTitle = 'Implement LocalStorage Abstraction';
    expect(screen.getByText(taskTitle)).toBeInTheDocument();

    const deleteBtn = screen.getByRole('button', { name: new RegExp(`Delete task ${taskTitle}`, 'i') });
    await userEvent.click(deleteBtn);

    expect(screen.getByText(/Are you sure you want to delete/i)).toBeInTheDocument();

    const confirmDeleteBtn = screen.getByRole('button', { name: /^Delete$/i });
    await userEvent.click(confirmDeleteBtn);

    expect(screen.queryByText(taskTitle)).not.toBeInTheDocument();
  });

  it('5. Safe Project Deletion: Deleting a project unassigns tasks WITHOUT deleting them', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const navProjectsBtn = screen.getAllByRole('button', { name: /^Projects$/i })[0];
    await userEvent.click(navProjectsBtn);

    const projName = 'Frontend Redesign';
    const projHeadings = screen.getAllByText(projName);
    expect(projHeadings.length).toBeGreaterThan(0);

    const deleteProjBtn = screen.getByRole('button', { name: new RegExp(`Delete project ${projName}`, 'i') });
    await userEvent.click(deleteProjBtn);

    expect(screen.getByText(/Safe Deletion Policy:/i)).toBeInTheDocument();

    const confirmBtn = screen.getByRole('button', { name: /Confirm Delete Project/i });
    await userEvent.click(confirmBtn);

    const navTaskBtn = screen.getAllByRole('button', { name: /All Tasks/i })[0];
    await userEvent.click(navTaskBtn);

    expect(screen.getByText('Design Dashboard Metrics & Quick Actions')).toBeInTheDocument();
  });

  it('6. Regression: Resets project filter to "all" when active project is deleted', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    // Select project Frontend Redesign from sidebar
    const projBtn = screen.getByRole('button', { name: /Frontend Redesign/i });
    await userEvent.click(projBtn);

    // Navigate to Projects view and delete Frontend Redesign
    const navProjectsBtn = screen.getAllByRole('button', { name: /^Projects$/i })[0];
    await userEvent.click(navProjectsBtn);

    const deleteProjBtn = screen.getByRole('button', { name: /Delete project Frontend Redesign/i });
    await userEvent.click(deleteProjBtn);

    const confirmBtn = screen.getByRole('button', { name: /Confirm Delete Project/i });
    await userEvent.click(confirmBtn);

    // Go to All Tasks - all tasks should be visible (filter reset to 'all')
    const navTaskBtn = screen.getAllByRole('button', { name: /All Tasks/i })[0];
    await userEvent.click(navTaskBtn);

    expect(screen.getByText('Implement LocalStorage Abstraction')).toBeInTheDocument();
  });

  it('7. Regression: Closes modal on Escape key press', async () => {
    render(<App />);

    const openBtns = screen.getAllByRole('button', { name: /Open Workspace/i });
    await userEvent.click(openBtns[0]);

    const newTaskBtn = screen.getAllByRole('button', { name: /New Task/i })[0];
    await userEvent.click(newTaskBtn);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
