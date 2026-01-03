import dagre from 'dagre'

/**
 * Calculate automatic layout for workflow nodes using Dagre
 */
export function calculateLayout(nodes, edges, direction = 'LR') {
  const g = new dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({ 
    rankdir: direction, // 'TB' (top-bottom), 'LR' (left-right), 'BT', 'RL'
    nodesep: 100, // Horizontal spacing between nodes
    ranksep: 100, // Vertical spacing between nodes
    marginx: 50,
    marginy: 50,
  })

  // Add nodes to graph
  nodes.forEach((node) => {
    // Estimate node size (you can make this more accurate)
    const width = 200
    const height = 100
    g.setNode(node.id, { width, height })
  })

  // Add edges to graph
  edges.forEach((edge) => {
    g.setEdge(edge.source, edge.target)
  })

  // Calculate layout
  dagre.layout(g)

  // Update node positions
  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = g.node(node.id)
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - 100, // Center the node
        y: nodeWithPosition.y - 50,
      },
    }
  })

  return layoutedNodes
}

/**
 * Apply auto-layout to workflow
 */
export function applyAutoLayout(nodes, edges, direction = 'LR') {
  if (nodes.length === 0) {
    return nodes
  }

  try {
    return calculateLayout(nodes, edges, direction)
  } catch (error) {
    console.error('Auto-layout failed:', error)
    return nodes
  }
}

