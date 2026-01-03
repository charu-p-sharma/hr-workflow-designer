export function createNode(type, position = { x: 250, y: 250 }) {
  const id = `${type}-${Date.now()}`
  
  const baseNode = {
    id,
    position,
    type,
    data: { title: '' },
  }

  switch (type) {
    case 'startNode':
      return {
        ...baseNode,
        data: {
          title: 'Start Workflow',
          description: '',
          metadata: {},
        },
      }
    case 'taskNode':
      return {
        ...baseNode,
        data: {
          title: 'Task',
          description: '',
          assignee: '',
          dueDate: '',
          customFields: {},
        },
      }
    case 'approvalNode':
      return {
        ...baseNode,
        data: {
          title: 'Approval',
          approverRole: 'Manager',
          autoApproveThreshold: 0,
        },
      }
    case 'automatedStepNode':
      return {
        ...baseNode,
        data: {
          title: 'Automated Step',
          action: '',
          actionParams: {},
        },
      }
    case 'endNode':
      return {
        ...baseNode,
        data: {
          endMessage: 'End Workflow',
          summary: false,
        },
      }
    default:
      return baseNode
  }
}

