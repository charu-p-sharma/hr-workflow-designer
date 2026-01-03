import { WorkflowService } from '../services/workflowService.js'

export async function simulateWorkflow(req, res, next) {
  try {
    const workflowData = req.body

    // Basic validation
    if (!workflowData || !workflowData.nodes) {
      return res.status(400).json({
        success: false,
        error: 'Invalid workflow data. Expected nodes and edges.',
      })
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Execute workflow simulation
    const result = await WorkflowService.simulateWorkflow(workflowData)

    res.json(result)
  } catch (error) {
    next(error)
  }
}

