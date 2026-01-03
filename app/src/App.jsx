import React, { useCallback } from 'react'
import { ReactFlowProvider } from 'reactflow'
import { WorkflowProvider } from './hooks/useWorkflow'
import { Sidebar } from './components/Canvas/Sidebar'
import { WorkflowCanvas } from './components/Canvas/WorkflowCanvas'
import { NodeFormPanel } from './components/Forms/NodeFormPanel'
import { WorkflowToolbar } from './components/Toolbar/WorkflowToolbar'
import { useWorkflow } from './hooks/useWorkflow'
import { createNode } from './utils/nodeFactory'

function WorkflowApp() {
  const { addNode, undo, redo } = useWorkflow()

  // Keyboard shortcuts for undo/redo
  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
        event.preventDefault()
        undo()
      } else if ((event.ctrlKey || event.metaKey) && (event.key === 'y' || (event.key === 'z' && event.shiftKey))) {
        event.preventDefault()
        redo()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo])

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()
      const nodeType = event.dataTransfer.getData('application/reactflow')
      if (!nodeType) return

      const reactFlowBounds = event.currentTarget.getBoundingClientRect()
      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      }

      const newNode = createNode(nodeType, position)
      addNode(newNode)
    },
    [addNode]
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  return (
    <div className="h-screen w-screen flex flex-col">
      <header className="border-b bg-white px-4 py-2 flex items-center gap-3">
        <img 
          src="/hrms_logo.png" 
          alt="HR Workflow Designer Logo" 
          className="h-8 w-8 object-contain"
        />
        <h1 className="text-xl font-semibold">HR Workflow Designer</h1>
      </header>
      <WorkflowToolbar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <div
          className="flex-1 relative"
          onDrop={onDrop}
          onDragOver={onDragOver}
        >
          <WorkflowCanvas />
        </div>
        <NodeFormPanel />
      </div>
    </div>
  )
}

function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <WorkflowApp />
      </WorkflowProvider>
    </ReactFlowProvider>
  )
}

export default App
