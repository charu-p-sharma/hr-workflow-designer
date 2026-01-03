import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Separator } from '../ui/separator'
import { ScrollArea } from '../ui/scroll-area'
import { CheckCircle, XCircle, Clock } from 'lucide-react'

export function ExecutionLog({ log }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'success':
        return <Badge variant="success">Success</Badge>
      case 'error':
        return <Badge variant="destructive">Error</Badge>
      default:
        return <Badge variant="secondary">Pending</Badge>
    }
  }

  const getNodeTypeColor = (nodeType) => {
    switch (nodeType) {
      case 'startNode':
        return 'text-green-700 bg-green-50'
      case 'endNode':
        return 'text-red-700 bg-red-50'
      case 'taskNode':
        return 'text-blue-700 bg-blue-50'
      case 'approvalNode':
        return 'text-amber-700 bg-amber-50'
      case 'automatedStepNode':
        return 'text-purple-700 bg-purple-50'
      default:
        return 'text-gray-700 bg-gray-50'
    }
  }

  return (
    <Card className="flex flex-col h-full max-h-full">
      <CardHeader className="flex-shrink-0 border-b">
        <CardTitle>Execution Log</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-0 flex flex-col">
        {log.length === 0 ? (
          <div className="p-4 text-sm text-muted-foreground text-center">
            No execution log available. Run a simulation to see the log.
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
              {log.map((entry, index) => (
                <div key={index}>
                  <div className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                    <div className="mt-0.5">
                      {getStatusIcon(entry.status)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Step {entry.step}</span>
                          <Badge
                            variant="outline"
                            className={`text-xs ${getNodeTypeColor(entry.nodeType)}`}
                          >
                            {entry.nodeType}
                          </Badge>
                        </div>
                        {getStatusBadge(entry.status)}
                      </div>
                      <div className="text-sm font-semibold">{entry.nodeTitle}</div>
                      <div className="text-xs text-muted-foreground">{entry.message}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(entry.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  {index < log.length - 1 && <Separator className="my-2" />}
                </div>
              ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

