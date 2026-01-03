/**
 * Predefined workflow templates for common HR processes
 */

export const workflowTemplates = [
  {
    id: 'employee-onboarding',
    name: 'Employee Onboarding',
    description: 'Complete onboarding workflow for new employees',
    nodes: [
      {
        id: 'start-1',
        type: 'startNode',
        position: { x: 100, y: 100 },
        data: { title: 'New Employee Joins' },
      },
      {
        id: 'task-1',
        type: 'taskNode',
        position: { x: 300, y: 100 },
        data: {
          title: 'Collect Documents',
          description: 'Collect ID, certificates, and other required documents',
          assignee: 'HR Team',
        },
      },
      {
        id: 'task-2',
        type: 'taskNode',
        position: { x: 500, y: 100 },
        data: {
          title: 'Setup Accounts',
          description: 'Create email, system access, and tool accounts',
          assignee: 'IT Team',
        },
      },
      {
        id: 'approval-1',
        type: 'approvalNode',
        position: { x: 700, y: 100 },
        data: {
          title: 'Manager Approval',
          approverRole: 'Manager',
          autoApproveThreshold: 0,
        },
      },
      {
        id: 'automated-1',
        type: 'automatedStepNode',
        position: { x: 900, y: 100 },
        data: {
          title: 'Send Welcome Email',
          action: 'send_email',
          actionParams: {
            to: '{{employee.email}}',
            subject: 'Welcome to the Company',
            body: 'Welcome! We are excited to have you on board.',
          },
        },
      },
      {
        id: 'end-1',
        type: 'endNode',
        position: { x: 1100, y: 100 },
        data: { endMessage: 'Onboarding Complete', summaryFlag: true },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1' },
      { id: 'e2', source: 'task-1', target: 'task-2' },
      { id: 'e3', source: 'task-2', target: 'approval-1' },
      { id: 'e4', source: 'approval-1', target: 'automated-1' },
      { id: 'e5', source: 'automated-1', target: 'end-1' },
    ],
  },
  {
    id: 'leave-request',
    name: 'Leave Request',
    description: 'Standard leave approval workflow',
    nodes: [
      {
        id: 'start-2',
        type: 'startNode',
        position: { x: 100, y: 100 },
        data: { title: 'Employee Requests Leave' },
      },
      {
        id: 'task-3',
        type: 'taskNode',
        position: { x: 300, y: 100 },
        data: {
          title: 'Submit Leave Form',
          description: 'Employee fills and submits leave request form',
          assignee: 'Employee',
        },
      },
      {
        id: 'approval-2',
        type: 'approvalNode',
        position: { x: 500, y: 100 },
        data: {
          title: 'Manager Approval',
          approverRole: 'Manager',
          autoApproveThreshold: 0,
        },
      },
      {
        id: 'approval-3',
        type: 'approvalNode',
        position: { x: 700, y: 100 },
        data: {
          title: 'HR Approval',
          approverRole: 'HRBP',
          autoApproveThreshold: 0,
        },
      },
      {
        id: 'automated-2',
        type: 'automatedStepNode',
        position: { x: 900, y: 100 },
        data: {
          title: 'Update Leave Balance',
          action: 'update_status',
          actionParams: {
            status: 'approved',
            comment: 'Leave approved and balance updated',
          },
        },
      },
      {
        id: 'end-2',
        type: 'endNode',
        position: { x: 1100, y: 100 },
        data: { endMessage: 'Leave Request Processed', summaryFlag: true },
      },
    ],
    edges: [
      { id: 'e6', source: 'start-2', target: 'task-3' },
      { id: 'e7', source: 'task-3', target: 'approval-2' },
      { id: 'e8', source: 'approval-2', target: 'approval-3' },
      { id: 'e9', source: 'approval-3', target: 'automated-2' },
      { id: 'e10', source: 'automated-2', target: 'end-2' },
    ],
  },
  {
    id: 'performance-review',
    name: 'Performance Review',
    description: 'Annual performance review workflow',
    nodes: [
      {
        id: 'start-3',
        type: 'startNode',
        position: { x: 100, y: 100 },
        data: { title: 'Performance Review Initiated' },
      },
      {
        id: 'task-4',
        type: 'taskNode',
        position: { x: 300, y: 100 },
        data: {
          title: 'Self Assessment',
          description: 'Employee completes self-assessment form',
          assignee: 'Employee',
        },
      },
      {
        id: 'task-5',
        type: 'taskNode',
        position: { x: 500, y: 100 },
        data: {
          title: 'Manager Review',
          description: 'Manager reviews and provides feedback',
          assignee: 'Manager',
        },
      },
      {
        id: 'approval-4',
        type: 'approvalNode',
        position: { x: 700, y: 100 },
        data: {
          title: 'HR Review',
          approverRole: 'HRBP',
          autoApproveThreshold: 0,
        },
      },
      {
        id: 'approval-5',
        type: 'approvalNode',
        position: { x: 900, y: 100 },
        data: {
          title: 'Director Approval',
          approverRole: 'Director',
          autoApproveThreshold: 0,
        },
      },
      {
        id: 'automated-3',
        type: 'automatedStepNode',
        position: { x: 1100, y: 100 },
        data: {
          title: 'Generate Review Document',
          action: 'generate_doc',
          actionParams: {
            template: 'performance_review',
            recipient: '{{employee.email}}',
          },
        },
      },
      {
        id: 'end-3',
        type: 'endNode',
        position: { x: 1300, y: 100 },
        data: { endMessage: 'Performance Review Complete', summaryFlag: true },
      },
    ],
    edges: [
      { id: 'e11', source: 'start-3', target: 'task-4' },
      { id: 'e12', source: 'task-4', target: 'task-5' },
      { id: 'e13', source: 'task-5', target: 'approval-4' },
      { id: 'e14', source: 'approval-4', target: 'approval-5' },
      { id: 'e15', source: 'approval-5', target: 'automated-3' },
      { id: 'e16', source: 'automated-3', target: 'end-3' },
    ],
  },
]

/**
 * Apply a template to the workflow
 */
export function applyTemplate(templateId) {
  const template = workflowTemplates.find((t) => t.id === templateId)
  if (!template) {
    return null
  }
  
  // Generate unique IDs for nodes and edges
  const nodeIdMap = {}
  const nodes = template.nodes.map((node) => {
    const newId = `${node.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    nodeIdMap[node.id] = newId
    return {
      ...node,
      id: newId,
    }
  })
  
  const edges = template.edges.map((edge, index) => ({
    ...edge,
    id: `edge-${Date.now()}-${index}`,
    source: nodeIdMap[edge.source],
    target: nodeIdMap[edge.target],
  }))
  
  return { nodes, edges }
}

