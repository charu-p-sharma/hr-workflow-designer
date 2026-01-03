import { useState, useEffect } from 'react'
import { getAutomations, simulateWorkflow } from '../services/mockAPI'

export function useMockAPI() {
  const [automations, setAutomations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchAutomations() {
      try {
        setLoading(true)
        const data = await getAutomations()
        setAutomations(data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchAutomations()
  }, [])

  const simulate = async (workflowData) => {
    try {
      setLoading(true)
      const result = await simulateWorkflow(workflowData)
      return result
    } catch (err) {
      return {
        success: false,
        error: err.message,
        log: [],
      }
    } finally {
      setLoading(false)
    }
  }

  return {
    automations,
    loading,
    error,
    simulate,
  }
}

