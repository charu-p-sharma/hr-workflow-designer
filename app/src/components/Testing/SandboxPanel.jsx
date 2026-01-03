import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { useWorkflow } from '../../hooks/useWorkflow'
import { useAPI } from '../../hooks/useAPI'
import { serializeWorkflow } from '../../utils/workflowSerializer'
import { validateWorkflow } from '../../utils/workflowValidation'
import { ExecutionLog } from './ExecutionLog'
import { Play, AlertCircle } from 'lucide-react'
import { Badge } from '../ui/badge'

export function SandboxPanel() {
  const { nodes, edges } = useWorkflow()
  const { simulate, loading } = useAPI()
  const [executionResult, setExecutionResult] = useState(null)
  const [validationResult, setValidationResult] = useState(null)

  const handleSimulate = async () => {
    // Validate workflow first
    const validation = validateWorkflow(nodes, edges)
    setValidationResult(validation)

    if (!validation.isValid) {
      setExecutionResult(null)
      return
    }

    // Serialize workflow
    const workflowData = serializeWorkflow(nodes, edges)

    // Simulate
    const result = await simulate(workflowData)
    setExecutionResult(result)
  }

  return (
    <div className="h-full flex flex-col min-h-0 gap-4">
      <Card className="flex-shrink-0">
        <CardHeader>
          <CardTitle>Workflow Testing</CardTitle>
          <CardDescription>
            Test your workflow execution
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleSimulate}
            disabled={loading || nodes.length === 0}
            className="w-full"
          >
            <Play className="h-4 w-4 mr-2" />
            {loading ? 'Running...' : 'Run Simulation'}
          </Button>

          {validationResult && (
            <div className="space-y-2">
              {validationResult.errors.length > 0 && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                  <div className="flex items-center gap-2 text-destructive font-medium mb-2">
                    <AlertCircle className="h-4 w-4" />
                    Validation Errors
                  </div>
                  <ul className="list-disc list-inside text-sm text-destructive space-y-1">
                    {validationResult.errors.map((error, idx) => (
                      <li key={idx}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {validationResult.warnings.length > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
                  <div className="flex items-center gap-2 text-amber-700 font-medium mb-2">
                    <AlertCircle className="h-4 w-4" />
                    Warnings
                  </div>
                  <ul className="list-disc list-inside text-sm text-amber-700 space-y-1">
                    {validationResult.warnings.map((warning, idx) => (
                      <li key={idx}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}

              {validationResult.isValid && validationResult.warnings.length === 0 && (
                <Badge variant="success" className="w-full justify-center">
                  Workflow is valid
                </Badge>
              )}
            </div>
          )}

          {executionResult && (
            <div className="space-y-2">
              {executionResult.success ? (
                <Badge variant="success" className="w-full justify-center">
                  Simulation completed successfully
                </Badge>
              ) : (
                <Badge variant="destructive" className="w-full justify-center">
                  Simulation failed: {executionResult.error}
                </Badge>
              )}
              {executionResult.summary && (
                <div className="text-sm text-muted-foreground">
                  Total Steps: {executionResult.summary.totalSteps} | 
                  Successful: {executionResult.summary.successfulSteps} | 
                  Failed: {executionResult.summary.failedSteps}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {executionResult && executionResult.log && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden" style={{ maxHeight: '100%' }}>
          <ExecutionLog log={executionResult.log} />
        </div>
      )}
    </div>
  )
}

