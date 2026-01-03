import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Button } from '../ui/button'
import { useWorkflow } from '../../hooks/useWorkflow'
import { Plus, X } from 'lucide-react'

export function TaskNodeForm({ node }) {
  const { updateNode } = useWorkflow()
  const [title, setTitle] = useState(node.data.title || '')
  const [description, setDescription] = useState(node.data.description || '')
  const [assignee, setAssignee] = useState(node.data.assignee || '')
  const [dueDate, setDueDate] = useState(node.data.dueDate || '')
  const [customFields, setCustomFields] = useState(node.data.customFields || {})

  useEffect(() => {
    setTitle(node.data.title || '')
    setDescription(node.data.description || '')
    setAssignee(node.data.assignee || '')
    setDueDate(node.data.dueDate || '')
    setCustomFields(node.data.customFields || {})
  }, [node])

  const updateField = (field, value) => {
    updateNode(node.id, { [field]: value })
  }

  const handleCustomFieldKeyChange = (oldKey, newKey) => {
    const newFields = { ...customFields }
    if (oldKey !== newKey) {
      delete newFields[oldKey]
    }
    newFields[newKey] = customFields[oldKey] || ''
    setCustomFields(newFields)
    updateNode(node.id, { customFields: newFields })
  }

  const handleCustomFieldValueChange = (key, value) => {
    const newFields = { ...customFields, [key]: value }
    setCustomFields(newFields)
    updateNode(node.id, { customFields: newFields })
  }

  const addCustomField = () => {
    const newKey = `field${Object.keys(customFields).length + 1}`
    const newFields = { ...customFields, [newKey]: '' }
    setCustomFields(newFields)
    updateNode(node.id, { customFields: newFields })
  }

  const removeCustomField = (key) => {
    const newFields = { ...customFields }
    delete newFields[key]
    setCustomFields(newFields)
    updateNode(node.id, { customFields: newFields })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="task-title">Title *</Label>
        <Input
          id="task-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            updateField('title', e.target.value)
          }}
          placeholder="Task Title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="task-description">Description</Label>
        <Textarea
          id="task-description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value)
            updateField('description', e.target.value)
          }}
          placeholder="Task description"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="task-assignee">Assignee</Label>
        <Input
          id="task-assignee"
          value={assignee}
          onChange={(e) => {
            setAssignee(e.target.value)
            updateField('assignee', e.target.value)
          }}
          placeholder="Assignee name or email"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="task-due-date">Due Date</Label>
        <Input
          id="task-due-date"
          type="date"
          value={dueDate}
          onChange={(e) => {
            setDueDate(e.target.value)
            updateField('dueDate', e.target.value)
          }}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Custom Fields</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addCustomField}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="space-y-2">
          {Object.entries(customFields).map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <Input
                value={key}
                onChange={(e) => handleCustomFieldKeyChange(key, e.target.value)}
                placeholder="Field name"
                className="flex-1"
              />
              <Input
                value={value}
                onChange={(e) => handleCustomFieldValueChange(key, e.target.value)}
                placeholder="Field value"
                className="flex-1"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => removeCustomField(key)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {Object.keys(customFields).length === 0 && (
            <p className="text-sm text-muted-foreground">No custom fields</p>
          )}
        </div>
      </div>
    </div>
  )
}

