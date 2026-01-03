import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { useWorkflow } from '../../hooks/useWorkflow'
import { Plus, X } from 'lucide-react'

export function StartNodeForm({ node }) {
  const { updateNode } = useWorkflow()
  const [title, setTitle] = useState(node.data.title || '')
  const [metadata, setMetadata] = useState(node.data.metadata || {})

  useEffect(() => {
    setTitle(node.data.title || '')
    setMetadata(node.data.metadata || {})
  }, [node])

  const handleTitleChange = (e) => {
    const newTitle = e.target.value
    setTitle(newTitle)
    updateNode(node.id, { title: newTitle })
  }

  const handleMetadataKeyChange = (oldKey, newKey) => {
    const newMetadata = { ...metadata }
    if (oldKey !== newKey) {
      delete newMetadata[oldKey]
    }
    newMetadata[newKey] = metadata[oldKey] || ''
    setMetadata(newMetadata)
    updateNode(node.id, { metadata: newMetadata })
  }

  const handleMetadataValueChange = (key, value) => {
    const newMetadata = { ...metadata, [key]: value }
    setMetadata(newMetadata)
    updateNode(node.id, { metadata: newMetadata })
  }

  const addMetadataField = () => {
    const newKey = `key${Object.keys(metadata).length + 1}`
    const newMetadata = { ...metadata, [newKey]: '' }
    setMetadata(newMetadata)
    updateNode(node.id, { metadata: newMetadata })
  }

  const removeMetadataField = (key) => {
    const newMetadata = { ...metadata }
    delete newMetadata[key]
    setMetadata(newMetadata)
    updateNode(node.id, { metadata: newMetadata })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="start-title">Title</Label>
        <Input
          id="start-title"
          value={title}
          onChange={handleTitleChange}
          placeholder="Start Workflow"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Metadata (Key-Value Pairs)</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addMetadataField}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="space-y-2">
          {Object.entries(metadata).map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <Input
                value={key}
                onChange={(e) => handleMetadataKeyChange(key, e.target.value)}
                placeholder="Key"
                className="flex-1"
              />
              <Input
                value={value}
                onChange={(e) => handleMetadataValueChange(key, e.target.value)}
                placeholder="Value"
                className="flex-1"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => removeMetadataField(key)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {Object.keys(metadata).length === 0 && (
            <p className="text-sm text-muted-foreground">No metadata fields</p>
          )}
        </div>
      </div>
    </div>
  )
}

