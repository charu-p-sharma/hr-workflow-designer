// Mock automations data (can be moved to database later)
const automations = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
  {
    id: 'create_notification',
    label: 'Create Notification',
    params: ['message', 'channel'],
  },
  {
    id: 'update_status',
    label: 'Update Status',
    params: ['status', 'comment'],
  },
]

export async function getAutomations(req, res, next) {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    res.json(automations)
  } catch (error) {
    next(error)
  }
}

