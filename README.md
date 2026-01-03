# HR Workflow Designer

A modern, visual workflow designer application built with React and React Flow. This application enables HR administrators to create, configure, and test internal workflows such as employee onboarding, leave approval, document verification, and more through an intuitive drag-and-drop interface.

## Features

### Core Workflow Features
- **Drag-and-Drop Canvas**: Intuitive visual workflow builder with React Flow
- **5 Custom Node Types**: Start, Task, Approval, Automated Step, and End nodes
- **Node Configuration**: Dynamic forms for each node type with validation
- **Workflow Testing**: Built-in simulation engine with step-by-step execution logs
- **Workflow Validation**: Real-time validation with error and warning detection

### Advanced Features
- **Export/Import**: Save and load workflows as JSON files
- **Undo/Redo**: Full history management with keyboard shortcuts (Ctrl+Z, Ctrl+Y)
- **Node Templates**: Pre-built templates for common HR workflows (Onboarding, Leave Request, Performance Review)
- **Auto-Layout**: Automatic node positioning with multiple layout directions (Left-Right, Top-Bottom, Right-Left, Bottom-Top)
- **Node Version History**: Track and view version history for each node with timestamps and data snapshots
- **Zoom & Pan**: Full canvas navigation with minimap support
- **Professional UI**: Built with shadcn/ui components for consistent, accessible design

### Node Types

1. **Start Node** - Workflow entry point with custom metadata support
2. **Task Node** - Human task assignments with assignee, due date, and custom fields
3. **Approval Node** - Role-based approval workflows with configurable approver roles and auto-approve thresholds
4. **Automated Step Node** - System-triggered actions with dynamic parameter configuration
5. **End Node** - Workflow completion point with custom end messages

## Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher

Check your versions:
```bash
node --version
npm --version
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/charu-p-sharma/hr-workflow-designer.git
   cd hr-workflow-designer
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```
   This installs dependencies for root, frontend (app), and backend (api).

3. **Set up environment variables**
   
   Create `api/.env` file:
   ```bash
   cd api
   cp .env.example .env  # If .env.example exists, or create .env manually
   ```
   
   Add the following to `api/.env`:
   ```
   PORT=3001
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:5173
   ```

   Create `app/.env` file (optional, defaults will work):
   ```bash
   cd ../app
   ```
   
   Add the following to `app/.env` (if needed):
   ```
   VITE_API_URL=http://localhost:3001/api
   ```

## Running the Application

### Option 1: Run Both Frontend and Backend Together (Recommended)

From the root directory:
```bash
npm run dev
```

This starts both servers concurrently:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

### Option 2: Run Separately

**Terminal 1 - Backend API:**
```bash
npm run dev:api
```

**Terminal 2 - Frontend App:**
```bash
npm run dev:app
```

### Access the Application

- **Frontend**: Open `http://localhost:5173` in your browser
- **Backend API**: `http://localhost:3001`
- **Health Check**: `http://localhost:3001/health`

## Building for Production

**Build Frontend:**
```bash
npm run build
```
Production files will be in `app/dist` directory.

**Start Production Backend:**
```bash
npm run start:api
```

**Preview Production Build:**
```bash
npm run preview
```

## Usage Guide

### Creating a Workflow

1. **Add Nodes**: Drag nodes from the left sidebar onto the canvas, or click to add them
2. **Connect Nodes**: Click and drag from a node's output handle (bottom) to another node's input handle (top)
3. **Configure Nodes**: Click on any node to open the configuration panel on the right
4. **Delete Nodes/Edges**: Select and press `Delete` or `Backspace`

### Using Templates

1. Click the **"Templates"** button in the toolbar
2. Select a template (Employee Onboarding, Leave Request, or Performance Review)
3. The template will load with pre-configured nodes and connections
4. Customize as needed

### Export/Import Workflows

- **Export**: Click the **"Export"** button in the toolbar to download your workflow as JSON
- **Import**: Click the **"Import"** button and select a JSON file to load a workflow

### Undo/Redo

- Use the **Undo/Redo** buttons in the toolbar, or
- Keyboard shortcuts: `Ctrl+Z` (Undo), `Ctrl+Y` (Redo)

### Auto-Layout

1. Click the **"Auto Layout"** button in the toolbar
2. Choose a layout direction:
   - Left to Right
   - Top to Bottom
   - Right to Left
   - Bottom to Top

### Testing Workflows

1. Click the **"Testing"** tab in the right panel
2. Click **"Run Simulation"** button
3. Review validation results and execution logs
4. Check the step-by-step execution timeline

### Viewing Node History

1. Select a node on the canvas
2. Click the **"History"** tab in the right panel
3. View all version history with timestamps and data snapshots

## Technology Stack

### Frontend
- **React 19.2+** - UI library
- **Vite 7.0** - Build tool and dev server
- **React Flow 11.11** - Workflow visualization
- **shadcn/ui** - Component library (Radix UI)
- **Tailwind CSS 3.4** - Styling
- **dagre** - Auto-layout algorithm

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime environment

### Utilities
- **axios** - HTTP client
- **date-fns** - Date manipulation
- **lucide-react** - Icons

## Project Structure

```
hrms/
├── app/                    # Frontend React Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── Canvas/    # Workflow canvas components
│   │   │   ├── Forms/     # Node configuration forms
│   │   │   ├── Testing/   # Workflow testing components
│   │   │   ├── Toolbar/   # Toolbar components
│   │   │   └── NodeHistory/ # Node history components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── App.jsx
│   ├── public/
│   └── package.json
├── api/                    # Backend Express API
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Route controllers
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Express middleware
│   │   └── server.js
│   └── package.json
├── package.json           # Root package.json with workspace scripts
└── README.md
```

## API Endpoints

- **GET `/api/automations`** - Returns available automated actions
- **POST `/api/simulate`** - Simulates workflow execution
- **GET `/health`** - Health check endpoint

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Charu Pankaj Sharma** - [charu-p-sharma](https://github.com/charu-p-sharma)

For support, email charupsharma5@gmail.com or open an issue in the repository.

---

Made with React and React Flow
<img width="1918" height="867" alt="image" src="https://github.com/user-attachments/assets/5c320fc8-47b8-4e8f-a90b-c79ac5befb25" />


