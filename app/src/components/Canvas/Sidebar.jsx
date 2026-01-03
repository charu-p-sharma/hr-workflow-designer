import React from 'react'
import { User, FileText, CheckCircle, Zap, UserCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { useWorkflow } from '../../hooks/useWorkflow'
import { createNode } from '../../utils/nodeFactory'

const nodeTypes = [
  {
    type: 'startNode',
    label: 'Start',
    icon: User,
    description: 'Workflow entry point',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
  },
  {
    type: 'taskNode',
    label: 'Task',
    icon: FileText,
    description: 'Human task step',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
  },
  {
    type: 'approvalNode',
    label: 'Approval',
    icon: CheckCircle,
    description: 'Manager approval step',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
  },
  {
    type: 'automatedStepNode',
    label: 'Automated Step',
    icon: Zap,
    description: 'System action',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
  },
  {
    type: 'endNode',
    label: 'End',
    icon: UserCheck,
    description: 'Workflow completion',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
  },
]

export function Sidebar() {
  const { addNode } = useWorkflow()

  const handleAddNode = (nodeType) => {
    const newNode = createNode(nodeType, {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    })
    addNode(newNode)
  }

  return (
    <div className="w-64 h-full bg-gray-50 border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Node Palette</h2>
        <p className="text-sm text-gray-600 mb-4">
          Drag or click to add nodes to the canvas
        </p>
        <Separator className="mb-4" />
        
        <div className="space-y-2">
          {nodeTypes.map((nodeType) => {
            const Icon = nodeType.icon
            return (
              <Card
                key={nodeType.type}
                className="cursor-move hover:shadow-md transition-shadow"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/reactflow', nodeType.type)
                  e.dataTransfer.effectAllowed = 'move'
                }}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded ${nodeType.bgColor}`}>
                      <Icon className={`h-4 w-4 ${nodeType.color}`} />
                    </div>
                    <CardTitle className="text-sm">{nodeType.label}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-xs">
                    {nodeType.description}
                  </CardDescription>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => handleAddNode(nodeType.type)}
                  >
                    Add Node
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

