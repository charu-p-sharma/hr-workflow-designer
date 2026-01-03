import React, { useRef, useState } from 'react'
import { Button } from '../ui/button'
import { 
  Download, 
  Upload, 
  Undo2, 
  Redo2, 
  Layout, 
  FileText,
  ChevronDown
} from 'lucide-react'
import { useWorkflow } from '../../hooks/useWorkflow'
import { exportWorkflow, importWorkflow } from '../../utils/workflowIO'
import { workflowTemplates, applyTemplate } from '../../utils/nodeTemplates'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { ConfirmDialog } from '../ui/confirm-dialog'
import { AlertDialog } from '../ui/alert-dialog'

export function WorkflowToolbar() {
  const { nodes, edges, undo, redo, canUndo, canRedo, importWorkflow, applyLayout, loadWorkflow } = useWorkflow()
  const fileInputRef = useRef(null)
  
  // Dialog states
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [alertDialogOpen, setAlertDialogOpen] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')
  const [alertTitle, setAlertTitle] = useState('')
  const [pendingTemplate, setPendingTemplate] = useState(null)

  const handleExport = () => {
    const result = exportWorkflow(nodes, edges)
    if (result.success) {
      setAlertTitle('Export Successful')
      setAlertMessage('Workflow exported successfully!')
      setAlertDialogOpen(true)
    } else {
      setAlertTitle('Export Failed')
      setAlertMessage(result.message)
      setAlertDialogOpen(true)
    }
  }

  const handleImport = (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Check if there's existing workflow
    if (nodes.length > 0 || edges.length > 0) {
      setPendingTemplate({ type: 'import', file })
      setConfirmDialogOpen(true)
      return
    }

    importWorkflow(file)
      .then((result) => {
        if (result.success) {
          importWorkflow(result.nodes, result.edges)
          setAlertTitle('Import Successful')
          setAlertMessage('Workflow imported successfully!')
          setAlertDialogOpen(true)
        }
      })
      .catch((error) => {
        setAlertTitle('Import Failed')
        setAlertMessage(error.message || 'Failed to import workflow')
        setAlertDialogOpen(true)
      })
    
    // Reset file input
    event.target.value = ''
  }

  const handleTemplateSelect = (templateId) => {
    const template = applyTemplate(templateId)
    if (template) {
      if (nodes.length > 0 || edges.length > 0) {
        setPendingTemplate({ type: 'template', template })
        setConfirmDialogOpen(true)
      } else {
        loadWorkflow(template.nodes, template.edges)
        setAlertTitle('Template Loaded')
        setAlertMessage('Workflow template loaded successfully!')
        setAlertDialogOpen(true)
      }
    }
  }

  const handleConfirmAction = () => {
    if (!pendingTemplate) return

    if (pendingTemplate.type === 'template') {
      loadWorkflow(pendingTemplate.template.nodes, pendingTemplate.template.edges)
      setAlertTitle('Template Loaded')
      setAlertMessage('Workflow template loaded successfully!')
      setAlertDialogOpen(true)
    } else if (pendingTemplate.type === 'import') {
      importWorkflow(pendingTemplate.file)
        .then((result) => {
          if (result.success) {
            importWorkflow(result.nodes, result.edges)
            setAlertTitle('Import Successful')
            setAlertMessage('Workflow imported successfully!')
            setAlertDialogOpen(true)
          }
        })
        .catch((error) => {
          setAlertTitle('Import Failed')
          setAlertMessage(error.message || 'Failed to import workflow')
          setAlertDialogOpen(true)
        })
    }

    setPendingTemplate(null)
  }

  const handleAutoLayout = (direction) => {
    applyLayout(direction)
  }

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b bg-white">
      {/* Export/Import */}
      <Button
        variant="outline"
        size="sm"
        onClick={handleExport}
        disabled={nodes.length === 0}
        title="Export workflow as JSON"
      >
        <Download className="h-4 w-4 mr-1" />
        Export
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        title="Import workflow from JSON"
      >
        <Upload className="h-4 w-4 mr-1" />
        Import
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Undo/Redo */}
      <Button
        variant="outline"
        size="sm"
        onClick={undo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
      >
        <Undo2 className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={redo}
        disabled={!canRedo}
        title="Redo (Ctrl+Y)"
      >
        <Redo2 className="h-4 w-4" />
      </Button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Auto Layout */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" title="Auto-layout workflow">
            <Layout className="h-4 w-4 mr-1" />
            Auto Layout
            <ChevronDown className="h-4 w-4 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => handleAutoLayout('LR')}>
            Left to Right
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAutoLayout('TB')}>
            Top to Bottom
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAutoLayout('RL')}>
            Right to Left
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAutoLayout('BT')}>
            Bottom to Top
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Templates */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" title="Load workflow template">
            <FileText className="h-4 w-4 mr-1" />
            Templates
            <ChevronDown className="h-4 w-4 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {workflowTemplates.map((template) => (
            <DropdownMenuItem
              key={template.id}
              onClick={() => handleTemplateSelect(template.id)}
            >
              <div>
                <div className="font-medium">{template.name}</div>
                <div className="text-xs text-muted-foreground">
                  {template.description}
                </div>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmDialogOpen}
        onOpenChange={setConfirmDialogOpen}
        title="Replace Workflow?"
        description="This will replace your current workflow. This action cannot be undone. Do you want to continue?"
        onConfirm={handleConfirmAction}
        confirmText="Continue"
        cancelText="Cancel"
      />

      {/* Alert Dialog */}
      <AlertDialog
        open={alertDialogOpen}
        onOpenChange={setAlertDialogOpen}
        title={alertTitle}
        message={alertMessage}
        type={alertTitle.includes('Failed') ? 'error' : 'success'}
      />
    </div>
  )
}

