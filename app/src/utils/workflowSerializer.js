export function serializeWorkflow(nodes, edges) {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data,
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: edge.type,
    })),
    metadata: {
      createdAt: new Date().toISOString(),
      version: '1.0',
    },
  }
}

export function deserializeWorkflow(workflowData) {
  return {
    nodes: workflowData.nodes || [],
    edges: workflowData.edges || [],
  }
}

