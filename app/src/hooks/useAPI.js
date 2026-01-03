import { useState, useEffect } from 'react'
import apiClient from '../lib/apiClient'

export function useAPI() {
  const [automations, setAutomations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchAutomations() {
      try {
        setLoading(true)
        const data = await apiClient.get('/automations')
        setAutomations(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error('Failed to fetch automations:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchAutomations()
  }, [])

  const simulate = async (workflowData) => {
    try {
      setLoading(true)
      const result = await apiClient.post('/simulate', workflowData)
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

