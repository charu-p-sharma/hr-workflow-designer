export function validateWorkflow(nodes, edges) {
  const errors = []
  const warnings = []

  // Check for start node
  const startNodes = nodes.filter((node) => node.type === 'startNode')
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node')
  } else if (startNodes.length > 1) {
    warnings.push('Workflow has multiple Start nodes. Only one is recommended.')
  }

  // Check for end node
  const endNodes = nodes.filter((node) => node.type === 'endNode')
  if (endNodes.length === 0) {
    warnings.push('Workflow should have at least one End node')
  }

  // Check for isolated nodes (nodes with no connections)
  const connectedNodeIds = new Set()
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source)
    connectedNodeIds.add(edge.target)
  })

  nodes.forEach((node) => {
    if (node.type !== 'startNode' && node.type !== 'endNode') {
      if (!connectedNodeIds.has(node.id)) {
        warnings.push(`Node "${node.data.title || node.id}" is not connected`)
      }
    }
  })

  // Check start node connections
  startNodes.forEach((startNode) => {
    const hasOutgoing = edges.some((edge) => edge.source === startNode.id)
    if (!hasOutgoing) {
      warnings.push('Start node should have outgoing connections')
    }
  })

  // Check end node connections
  endNodes.forEach((endNode) => {
    const hasIncoming = edges.some((edge) => edge.target === endNode.id)
    if (!hasIncoming) {
      warnings.push('End node should have incoming connections')
    }
  })

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  }
}

