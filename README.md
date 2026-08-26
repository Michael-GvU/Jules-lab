# Jules Lab - Full-Stack Task Management Application

**Jules Lab** is a modern, high-performance task management web application built with React, TypeScript, and Tailwind CSS. It features a clean architecture, zero-external-dependency local persistence, safe project deletion workflows, comprehensive search/filtering/sorting, and responsive layouts across all device viewports.

---

## 🌟 Key Features

### 1. Landing Page / Entry Experience
- Hero banner with quick "Open Workspace" action.
- Feature highlights explaining dashboard overview, project organization, and zero-latency local storage persistence.

### 2. Workspace Dashboard
- Real-time summary metric cards: **Total Tasks**, **Pending Todo**, **In Progress**, and **Completed**.
- Overall workspace completion progress bar.
- Projects breakdown with custom color indicators and completion percentages.
- Recent activity feed with quick status toggle capability.

### 3. Task Management
- Full CRUD operations for tasks (Create, Edit, Delete with confirmation modal, Toggle Status).
- Status options: `Todo`, `In Progress`, `Completed`.
- Priority levels: `Low`, `Medium`, `High` with visual badge indicators.
- Due dates and project assignments.
- Real-time search across titles and descriptions.
- Multi-field filtering (Status, Priority, Project) and multi-directional sorting (Due Date, Priority, Title, Date Created).

### 4. Projects & Safe Deletion
- Group tasks into custom projects with unique color tags.
- View project completion rates and task counts.
- **Safe Project Deletion Policy**: Deleting a project removes the project while preserving all associated tasks, reassigning them as **Unassigned**.

### 5. Local Storage Abstraction & Data Persistence
- Encapsulated `storageService` handles reading/writing tasks and projects to `localStorage`.
- Automatic seed data initialization on first load.
- Demo data reset button to restore default workspace state anytime.

### 6. Responsive Design & Accessibility
- Tailored responsive layouts for 375px mobile, 390px mobile, 768px tablet, and desktop breakpoints.
- Accessible controls with semantic HTML, keyboard navigation, ARIA labels, and color+text status semantics.

---

## 🏗️ Architecture

The codebase follows a clean separation of concerns:

```
src/
├── components/          # UI components (LandingPage, AppLayout, DashboardView, TasksView, ProjectsView, TaskModal, ProjectModal)
├── context/             # React Context (TaskContext state manager & filtering/sorting computation)
├── services/            # Storage abstraction layer (storageService) and default seed data (seedData)
├── test/                # Unit and component integration tests (Vitest + Testing Library)
├── types/               # TypeScript domain interfaces and type definitions
├── App.tsx              # Application entry point and view switcher
└── main.tsx             # React DOM root renderer
```

---

## 🛠️ Setup & Execution Instructions

### Prerequisites
- **Node.js**: `v18+` or `v22+`
- **npm**: `v9+` or `v11+`

### Installation
```bash
npm install
```

### Development Server
Run the local Vite development server:
```bash
npm run dev
```

### Production Preview
Build and preview the production build locally:
```bash
npm run build
npm run preview
```

### TypeScript / Type Checking
Run strict TypeScript type checks:
```bash
npm run typecheck
```

### Testing (Vitest)
Execute unit and component integration tests:
```bash
npm run test
```

### Browser-Level Verification (Playwright)
Run the automated end-to-end browser verification script:
```bash
python3 /home/jules/verification/verify_app.py
```

---

## 🧪 Tests Covered

1. **Storage Service Persistence:**
   - Seed data initialization.
   - Reading/writing updated tasks and projects to `localStorage`.

2. **Core App Workflows:**
   - Navigating from Landing Page to Dashboard.
   - Creating tasks and displaying them in the task list.
   - Completing/incompleting tasks.
   - Deleting tasks with confirmation dialogs.
   - **Safe Project Deletion:** Verifying that deleting a project unassigns tasks (`projectId = null`) without deleting the tasks themselves.

---

## 🚀 Final Validation Commands

All validation checks pass cleanly:

```bash
npm run typecheck  # TypeScript check: Passed
npm run test       # Vitest suite: 7/7 tests Passed
npm run build      # Production build: Passed
```
