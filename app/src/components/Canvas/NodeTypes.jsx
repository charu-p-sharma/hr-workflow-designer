import React from 'react'
import { Handle, Position } from 'reactflow'
import { User, FileText, CheckCircle, Zap, UserCheck } from 'lucide-react'
import { cn } from '../../lib/utils'

const nodeBaseClasses = "rounded-lg border-2 shadow-md transition-all hover:shadow-lg"
const selectedClasses = "ring-2 ring-primary ring-offset-2"

export function StartNode({ data, selected }) {
  return (
    <div className={cn(nodeBaseClasses, "bg-green-50 border-green-300 min-w-[150px]", selected && selectedClasses)}>
      <div className="flex items-center gap-2 p-3 bg-green-100 rounded-t-lg">
        <User className="h-5 w-5 text-green-700" />
        <div className="font-semibold text-green-900">Start</div>
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-900">{data.title || 'Start Workflow'}</div>
        {data.description && (
          <div className="text-xs text-gray-600 mt-1">{data.description}</div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-green-500" />
    </div>
  )
}

export function TaskNode({ data, selected }) {
  return (
    <div className={cn(nodeBaseClasses, "bg-blue-50 border-blue-300 min-w-[200px]", selected && selectedClasses)}>
      <div className="flex items-center gap-2 p-3 bg-blue-100 rounded-t-lg">
        <FileText className="h-5 w-5 text-blue-700" />
        <div className="font-semibold text-blue-900">Task</div>
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-900">{data.title || 'Task'}</div>
        {data.description && (
          <div className="text-xs text-gray-600 mt-1">{data.description}</div>
        )}
        {data.assignee && (
          <div className="text-xs text-gray-500 mt-2">
            <span className="font-medium">Assignee:</span> {data.assignee}
          </div>
        )}
        {data.dueDate && (
          <div className="text-xs text-gray-500 mt-1">
            <span className="font-medium">Due:</span> {data.dueDate}
          </div>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="!bg-blue-500" />
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500" />
    </div>
  )
}

export function ApprovalNode({ data, selected }) {
  return (
    <div className={cn(nodeBaseClasses, "bg-amber-50 border-amber-300 min-w-[200px]", selected && selectedClasses)}>
      <div className="flex items-center gap-2 p-3 bg-amber-100 rounded-t-lg">
        <CheckCircle className="h-5 w-5 text-amber-700" />
        <div className="font-semibold text-amber-900">Approval</div>
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-900">{data.title || 'Approval'}</div>
        {data.approverRole && (
          <div className="text-xs text-gray-600 mt-2">
            <span className="font-medium">Role:</span> {data.approverRole}
          </div>
        )}
        {data.autoApproveThreshold !== undefined && (
          <div className="text-xs text-gray-600 mt-1">
            <span className="font-medium">Threshold:</span> {data.autoApproveThreshold}
          </div>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="!bg-amber-500" />
      <Handle type="source" position={Position.Bottom} className="!bg-amber-500" />
    </div>
  )
}

export function AutomatedStepNode({ data, selected }) {
  return (
    <div className={cn(nodeBaseClasses, "bg-purple-50 border-purple-300 min-w-[200px]", selected && selectedClasses)}>
      <div className="flex items-center gap-2 p-3 bg-purple-100 rounded-t-lg">
        <Zap className="h-5 w-5 text-purple-700" />
        <div className="font-semibold text-purple-900">Automated</div>
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-900">{data.title || 'Automated Step'}</div>
        {data.action && (
          <div className="text-xs text-gray-600 mt-2">
            <span className="font-medium">Action:</span> {data.action}
          </div>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="!bg-purple-500" />
      <Handle type="source" position={Position.Bottom} className="!bg-purple-500" />
    </div>
  )
}

export function EndNode({ data, selected }) {
  return (
    <div className={cn(nodeBaseClasses, "bg-red-50 border-red-300 min-w-[150px]", selected && selectedClasses)}>
      <div className="flex items-center gap-2 p-3 bg-red-100 rounded-t-lg">
        <UserCheck className="h-5 w-5 text-red-700" />
        <div className="font-semibold text-red-900">End</div>
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-900">{data.endMessage || 'End Workflow'}</div>
      </div>
      <Handle type="target" position={Position.Top} className="!bg-red-500" />
    </div>
  )
}

export const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
}

