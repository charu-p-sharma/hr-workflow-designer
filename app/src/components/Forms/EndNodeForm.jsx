import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { Switch } from '../ui/switch'
import { useWorkflow } from '../../hooks/useWorkflow'

export function EndNodeForm({ node }) {
  const { updateNode } = useWorkflow()
  const [endMessage, setEndMessage] = useState(node.data.endMessage || '')
  const [summary, setSummary] = useState(node.data.summary || false)

  useEffect(() => {
    setEndMessage(node.data.endMessage || '')
    setSummary(node.data.summary || false)
  }, [node])

  const updateField = (field, value) => {
    updateNode(node.id, { [field]: value })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="end-message">End Message</Label>
        <Textarea
          id="end-message"
          value={endMessage}
          onChange={(e) => {
            setEndMessage(e.target.value)
            updateField('endMessage', e.target.value)
          }}
          placeholder="End Workflow"
          rows={3}
        />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="end-summary">Show Summary</Label>
        <Switch
          id="end-summary"
          checked={summary}
          onCheckedChange={(checked) => {
            setSummary(checked)
            updateField('summary', checked)
          }}
        />
      </div>
    </div>
  )
}

