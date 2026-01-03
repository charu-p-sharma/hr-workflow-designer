import React, { useMemo, useRef, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useReactFlow,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useWorkflow } from '../../hooks/useWorkflow'
import { nodeTypes } from './NodeTypes'

const gridPattern = {
  backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)',
  backgroundSize: '20px 20px',
}

function CanvasContent({ nodes }) {
  const { fitView } = useReactFlow()
  const prevNodesLengthRef = useRef(nodes.length)

  // Auto fit view when nodes are added
  useEffect(() => {
    if (nodes.length !== prevNodesLengthRef.current && nodes.length > 0) {
      setTimeout(() => fitView({ padding: 0.2 }), 100)
    }
    prevNodesLengthRef.current = nodes.length
  }, [nodes.length, fitView])

  return null
}

export function WorkflowCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onNodeClick, clearSelection } = useWorkflow()

  const defaultEdgeOptions = useMemo(
    () => ({
      style: { strokeWidth: 2 },
      type: 'smoothstep',
      animated: false,
    }),
    []
  )

  const edgeOptions = useMemo(
    () => ({
      style: { strokeWidth: 2 },
    }),
    []
  )

  return (
    <div className="w-full h-full relative" style={gridPattern}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={clearSelection}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        minZoom={0.1}
        maxZoom={2}
        deleteKeyCode={['Backspace', 'Delete']}
      >
        <CanvasContent nodes={nodes} />
        <Background color="#e5e7eb" gap={20} />
        <Controls position="bottom-right" />
        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'startNode':
                return '#10b981'
              case 'endNode':
                return '#ef4444'
              case 'taskNode':
                return '#3b82f6'
              case 'approvalNode':
                return '#f59e0b'
              case 'automatedStepNode':
                return '#8b5cf6'
              default:
                return '#6b7280'
            }
          }}
          position="bottom-left"
        />
      </ReactFlow>
    </div>
  )
}

