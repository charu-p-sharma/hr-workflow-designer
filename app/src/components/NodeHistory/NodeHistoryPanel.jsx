import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { ScrollArea } from '../ui/scroll-area'
import { Badge } from '../ui/badge'
import { format } from 'date-fns'

export function NodeHistoryPanel({ nodeId, history }) {
  if (!history || history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Node History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No version history available for this node.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Node History</CardTitle>
        <p className="text-xs text-muted-foreground">
          Version history for node: {nodeId}
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="space-y-3">
            {history
              .slice()
              .reverse()
              .map((version, index) => (
                <div
                  key={version.timestamp}
                  className="p-3 rounded-lg border bg-card space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Version {version.version}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(version.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                    </span>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium mb-1">Data Snapshot:</div>
                    <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-32">
                      {JSON.stringify(version.data, null, 2)}
                    </pre>
                  </div>
                </div>
              ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

