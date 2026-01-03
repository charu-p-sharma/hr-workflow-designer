import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react'
import { useNodesState, useEdgesState, addEdge } from 'reactflow'
import { applyAutoLayout } from '../utils/autoLayout'

const WorkflowContext = createContext(null)

const MAX_HISTORY = 50

export function WorkflowProvider({ children }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [selectedNode, setSelectedNode] = useState(null)
  
  // Undo/Redo history
  const historyRef = useRef([])
  const historyIndexRef = useRef(-1)
  const isUndoRedoRef = useRef(false)
  
  // Node version history
  const nodeHistoryRef = useRef({}) // { nodeId: [{ timestamp, data, ... }] }

  // Save state to history
  const saveToHistory = useCallback((nodesState, edgesState) => {
    if (isUndoRedoRef.current) {
      isUndoRedoRef.current = false
      return
    }
    
    const state = {
      nodes: JSON.parse(JSON.stringify(nodesState)),
      edges: JSON.parse(JSON.stringify(edgesState)),
      timestamp: Date.now(),
    }
    
    // Remove any future history if we're not at the end
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1)
    }
    
    // Add new state
    historyRef.current.push(state)
    
    // Limit history size
    if (historyRef.current.length > MAX_HISTORY) {
      historyRef.current.shift()
    } else {
      historyIndexRef.current = historyRef.current.length - 1
    }
  }, [])

  // Track node changes for history (skip initial render and undo/redo operations)
  const isInitialMount = useRef(true)
  const prevNodesLengthRef = useRef(0)
  const prevEdgesLengthRef = useRef(0)
  
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      prevNodesLengthRef.current = nodes.length
      prevEdgesLengthRef.current = edges.length
      // Save initial empty state
      if (nodes.length > 0 || edges.length > 0) {
        saveToHistory(nodes, edges)
      }
      return
    }
    
    // Only save to history if nodes/edges count changed and it's not an undo/redo operation
    if (!isUndoRedoRef.current && 
        (prevNodesLengthRef.current !== nodes.length || prevEdgesLengthRef.current !== edges.length)) {
      saveToHistory(nodes, edges)
    }
    
    prevNodesLengthRef.current = nodes.length
    prevEdgesLengthRef.current = edges.length
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes.length, edges.length])

  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => addEdge(params, eds))
    },
    [setEdges]
  )

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node)
  }, [])

  const addNode = useCallback((node) => {
    setNodes((nds) => {
      const newNodes = [...nds, node]
      // Track node version
      if (!nodeHistoryRef.current[node.id]) {
        nodeHistoryRef.current[node.id] = []
      }
      nodeHistoryRef.current[node.id].push({
        timestamp: Date.now(),
        data: JSON.parse(JSON.stringify(node.data)),
        version: nodeHistoryRef.current[node.id].length + 1,
      })
      return newNodes
    })
  }, [setNodes])

  const updateNode = useCallback((nodeId, data) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          const updatedNode = { ...node, data: { ...node.data, ...data } }
          // Track node version history
          if (!nodeHistoryRef.current[nodeId]) {
            nodeHistoryRef.current[nodeId] = []
          }
          nodeHistoryRef.current[nodeId].push({
            timestamp: Date.now(),
            data: JSON.parse(JSON.stringify(updatedNode.data)),
            version: nodeHistoryRef.current[nodeId].length + 1,
          })
          // Keep only last 10 versions per node
          if (nodeHistoryRef.current[nodeId].length > 10) {
            nodeHistoryRef.current[nodeId].shift()
          }
          return updatedNode
        }
        return node
      })
    )
    if (selectedNode?.id === nodeId) {
      setSelectedNode({ ...selectedNode, data: { ...selectedNode.data, ...data } })
    }
  }, [setNodes, selectedNode])

  const deleteNode = useCallback((nodeId) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId))
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
    }
  }, [setNodes, setEdges, selectedNode])

  const clearSelection = useCallback(() => {
    setSelectedNode(null)
  }, [])

  // Undo functionality
  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      isUndoRedoRef.current = true
      historyIndexRef.current -= 1
      const previousState = historyRef.current[historyIndexRef.current]
      setNodes(previousState.nodes)
      setEdges(previousState.edges)
    }
  }, [setNodes, setEdges])

  // Redo functionality
  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      isUndoRedoRef.current = true
      historyIndexRef.current += 1
      const nextState = historyRef.current[historyIndexRef.current]
      setNodes(nextState.nodes)
      setEdges(nextState.edges)
    }
  }, [setNodes, setEdges])

  // State for undo/redo availability
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)

  // Update undo/redo availability
  useEffect(() => {
    setCanUndo(historyIndexRef.current > 0)
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1)
  }, [nodes.length, edges.length])

  // Import workflow
  const importWorkflow = useCallback((importedNodes, importedEdges) => {
    isUndoRedoRef.current = true
    setNodes(importedNodes)
    setEdges(importedEdges)
    setSelectedNode(null)
    // Reset history after import
    historyRef.current = []
    historyIndexRef.current = -1
  }, [setNodes, setEdges])

  // Auto-layout
  const applyLayout = useCallback((direction = 'LR') => {
    const layoutedNodes = applyAutoLayout(nodes, edges, direction)
    isUndoRedoRef.current = true
    setNodes(layoutedNodes)
  }, [nodes, edges, setNodes])

  // Get node history
  const getNodeHistory = useCallback((nodeId) => {
    return nodeHistoryRef.current[nodeId] || []
  }, [])

  // Load workflow (for templates)
  const loadWorkflow = useCallback((newNodes, newEdges) => {
    isUndoRedoRef.current = true
    setNodes(newNodes)
    setEdges(newEdges)
    setSelectedNode(null)
    // Reset history after loading template
    historyRef.current = []
    historyIndexRef.current = -1
  }, [setNodes, setEdges])

  return (
    <WorkflowContext.Provider
      value={{
        nodes,
        edges,
        selectedNode,
        onNodesChange,
        onEdgesChange,
        onConnect,
        onNodeClick,
        addNode,
        updateNode,
        deleteNode,
        clearSelection,
        undo,
        redo,
        canUndo,
        canRedo,
        importWorkflow,
        applyLayout,
        getNodeHistory,
        loadWorkflow,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  )
}

export function useWorkflow() {
  const context = useContext(WorkflowContext)
  if (!context) {
    throw new Error('useWorkflow must be used within WorkflowProvider')
  }
  return context
}

