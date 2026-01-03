import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { useWorkflow } from '../../hooks/useWorkflow'
import { useAPI } from '../../hooks/useAPI'

export function AutomatedStepNodeForm({ node }) {
  const { updateNode } = useWorkflow()
  const { automations, loading } = useAPI()
  const [title, setTitle] = useState(node.data.title || '')
  const [action, setAction] = useState(node.data.action || '')
  const [actionParams, setActionParams] = useState(node.data.actionParams || {})

  useEffect(() => {
    setTitle(node.data.title || '')
    setAction(node.data.action || '')
    setActionParams(node.data.actionParams || {})
  }, [node])

  const selectedAutomation = automations.find((a) => a.id === action)

  useEffect(() => {
    if (selectedAutomation) {
      const newParams = {}
      selectedAutomation.params.forEach((param) => {
        newParams[param] = actionParams[param] || ''
      })
      setActionParams(newParams)
      updateNode(node.id, { action, actionParams: newParams })
    }
  }, [action, selectedAutomation])

  const updateField = (field, value) => {
    updateNode(node.id, { [field]: value })
  }

  const handleParamChange = (param, value) => {
    const newParams = { ...actionParams, [param]: value }
    setActionParams(newParams)
    updateNode(node.id, { actionParams: newParams })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="automated-title">Title</Label>
        <Input
          id="automated-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            updateField('title', e.target.value)
          }}
          placeholder="Automated Step Title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="automated-action">Action</Label>
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading actions...</p>
        ) : (
          <Select
            value={action}
            onValueChange={(value) => {
              setAction(value)
              updateField('action', value)
            }}
          >
            <SelectTrigger id="automated-action">
              <SelectValue placeholder="Select an action" />
            </SelectTrigger>
            <SelectContent>
              {automations.map((automation) => (
                <SelectItem key={automation.id} value={automation.id}>
                  {automation.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {selectedAutomation && selectedAutomation.params.length > 0 && (
        <div className="space-y-2">
          <Label>Action Parameters</Label>
          <div className="space-y-2">
            {selectedAutomation.params.map((param) => (
              <div key={param} className="space-y-1">
                <Label htmlFor={`param-${param}`} className="text-xs">
                  {param}
                </Label>
                <Input
                  id={`param-${param}`}
                  value={actionParams[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

