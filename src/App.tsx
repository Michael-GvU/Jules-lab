import { useState } from 'react';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import { LandingPage } from './components/LandingPage';
import { AppLayout } from './components/AppLayout';
import { DashboardView } from './components/DashboardView';
import { TasksView } from './components/TasksView';
import { ProjectsView } from './components/ProjectsView';
import { TaskModal } from './components/TaskModal';
import { ProjectModal } from './components/ProjectModal';
import { Task } from './types';

function MainAppContent() {
  const { activeView } = useTaskContext();

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const handleOpenNewTaskModal = () => {
    setTaskToEdit(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewProjectModal = () => {
    setIsProjectModalOpen(true);
  };

  if (activeView === 'landing') {
    return <LandingPage />;
  }

  return (
    <AppLayout
      onOpenNewTaskModal={handleOpenNewTaskModal}
      onOpenNewProjectModal={handleOpenNewProjectModal}
    >
      {activeView === 'dashboard' && (
        <DashboardView
          onOpenNewTaskModal={handleOpenNewTaskModal}
          onOpenNewProjectModal={handleOpenNewProjectModal}
        />
      )}

      {(activeView === 'tasks' || activeView === 'board') && (
        <TasksView
          key={activeView}
          initialMode={activeView === 'board' ? 'board' : 'list'}
          onOpenNewTaskModal={handleOpenNewTaskModal}
          onEditTask={handleEditTask}
        />
      )}

      {activeView === 'projects' && (
        <ProjectsView onOpenNewProjectModal={handleOpenNewProjectModal} />
      )}

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        taskToEdit={taskToEdit}
      />

      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
      />
    </AppLayout>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <MainAppContent />
    </TaskProvider>
  );
}
