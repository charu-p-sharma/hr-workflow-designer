import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { useWorkflow } from '../../hooks/useWorkflow'

export function ApprovalNodeForm({ node }) {
  const { updateNode } = useWorkflow()
  const [title, setTitle] = useState(node.data.title || '')
  const [approverRole, setApproverRole] = useState(node.data.approverRole || 'Manager')
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(node.data.autoApproveThreshold || 0)

  useEffect(() => {
    setTitle(node.data.title || '')
    setApproverRole(node.data.approverRole || 'Manager')
    setAutoApproveThreshold(node.data.autoApproveThreshold || 0)
  }, [node])

  const updateField = (field, value) => {
    updateNode(node.id, { [field]: value })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="approval-title">Title</Label>
        <Input
          id="approval-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            updateField('title', e.target.value)
          }}
          placeholder="Approval Title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="approval-role">Approver Role</Label>
        <Select
          value={approverRole}
          onValueChange={(value) => {
            setApproverRole(value)
            updateField('approverRole', value)
          }}
        >
          <SelectTrigger id="approval-role">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Manager">Manager</SelectItem>
            <SelectItem value="HRBP">HRBP</SelectItem>
            <SelectItem value="Director">Director</SelectItem>
            <SelectItem value="VP">VP</SelectItem>
            <SelectItem value="CEO">CEO</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="approval-threshold">Auto-Approve Threshold</Label>
        <Input
          id="approval-threshold"
          type="number"
          min="0"
          value={autoApproveThreshold}
          onChange={(e) => {
            const value = parseInt(e.target.value) || 0
            setAutoApproveThreshold(value)
            updateField('autoApproveThreshold', value)
          }}
          placeholder="0"
        />
        <p className="text-xs text-muted-foreground">
          Auto-approve if value is below this threshold
        </p>
      </div>
    </div>
  )
}

