import { serializeWorkflow, deserializeWorkflow } from './workflowSerializer'

/**
 * Export workflow to JSON file
 */
export function exportWorkflow(nodes, edges) {
  try {
    const workflowData = serializeWorkflow(nodes, edges)
    const jsonString = JSON.stringify(workflowData, null, 2)
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `workflow-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    return { success: true, message: 'Workflow exported successfully' }
  } catch (error) {
    return { success: false, message: `Export failed: ${error.message}` }
  }
}

/**
 * Import workflow from JSON file
 */
export function importWorkflow(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result)
        const { nodes, edges } = deserializeWorkflow(jsonData)
        
        // Validate the imported data
        if (!Array.isArray(nodes) || !Array.isArray(edges)) {
          throw new Error('Invalid workflow format: nodes and edges must be arrays')
        }
        
        resolve({ success: true, nodes, edges, message: 'Workflow imported successfully' })
      } catch (error) {
        reject({ success: false, message: `Import failed: ${error.message}` })
      }
    }
    
    reader.onerror = () => {
      reject({ success: false, message: 'Failed to read file' })
    }
    
    reader.readAsText(file)
  })
}

