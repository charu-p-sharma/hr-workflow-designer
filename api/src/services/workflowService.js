// Workflow simulation service
export class WorkflowService {
  static async simulateWorkflow(workflowData) {
    const executionLog = []
    const nodes = workflowData.nodes || []
    const edges = workflowData.edges || []

    // Find start node
    const startNode = nodes.find((n) => n.type === 'startNode')
    if (!startNode) {
      return {
        success: false,
        error: 'No start node found',
        log: [],
      }
    }

    // Simple BFS traversal
    const visited = new Set()
    const queue = [startNode.id]
    visited.add(startNode.id)

    executionLog.push({
      step: 1,
      nodeId: startNode.id,
      nodeType: startNode.type,
      nodeTitle: startNode.data.title || 'Start',
      status: 'success',
      message: 'Workflow started',
      timestamp: new Date().toISOString(),
    })

    let step = 2
    while (queue.length > 0) {
      const currentNodeId = queue.shift()
      const outgoingEdges = edges.filter((e) => e.source === currentNodeId)

      for (const edge of outgoingEdges) {
        const targetNode = nodes.find((n) => n.id === edge.target)
        if (targetNode && !visited.has(targetNode.id)) {
          visited.add(targetNode.id)
          queue.push(targetNode.id)

          // Simulate node execution (90% success rate)
          const nodeStatus = Math.random() > 0.1 ? 'success' : 'error'
          const nodeMessage = nodeStatus === 'success'
            ? `Executed ${targetNode.type}: ${targetNode.data.title || targetNode.id}`
            : `Error executing ${targetNode.type}`

          executionLog.push({
            step: step++,
            nodeId: targetNode.id,
            nodeType: targetNode.type,
            nodeTitle: targetNode.data.title || targetNode.id,
            status: nodeStatus,
            message: nodeMessage,
            timestamp: new Date().toISOString(),
          })

          // Stop on error
          if (nodeStatus === 'error') {
            return {
              success: false,
              error: nodeMessage,
              log: executionLog,
            }
          }
        }
      }
    }

    return {
      success: true,
      log: executionLog,
      summary: {
        totalSteps: executionLog.length,
        successfulSteps: executionLog.filter((l) => l.status === 'success').length,
        failedSteps: executionLog.filter((l) => l.status === 'error').length,
      },
    }
  }
}

