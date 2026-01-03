import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { ScrollArea } from '../ui/scroll-area'
import { useWorkflow } from '../../hooks/useWorkflow'
import { StartNodeForm } from './StartNodeForm'
import { TaskNodeForm } from './TaskNodeForm'
import { ApprovalNodeForm } from './ApprovalNodeForm'
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm'
import { EndNodeForm } from './EndNodeForm'
import { SandboxPanel } from '../Testing/SandboxPanel'
import { NodeHistoryPanel } from '../NodeHistory/NodeHistoryPanel'

export function NodeFormPanel() {
  const { selectedNode, getNodeHistory } = useWorkflow()

  const renderForm = () => {
    if (!selectedNode) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          Select a node to edit its properties
        </div>
      )
    }

    switch (selectedNode.type) {
      case 'startNode':
        return <StartNodeForm node={selectedNode} />
      case 'taskNode':
        return <TaskNodeForm node={selectedNode} />
      case 'approvalNode':
        return <ApprovalNodeForm node={selectedNode} />
      case 'automatedStepNode':
        return <AutomatedStepNodeForm node={selectedNode} />
      case 'endNode':
        return <EndNodeForm node={selectedNode} />
      default:
        return <div>Unknown node type</div>
    }
  }

  return (
    <div className="w-80 h-full bg-gray-50 border-l border-gray-200 flex flex-col">
      <Card className="flex-1 flex flex-col m-0 rounded-none border-0">
        <CardHeader className="border-b">
          <CardTitle>Node Configuration</CardTitle>
        </CardHeader>
        <Tabs defaultValue="config" className="flex-1 flex flex-col min-h-0">
          <TabsList className="mx-4 mt-4 flex-shrink-0">
            <TabsTrigger value="config">Configuration</TabsTrigger>
            <TabsTrigger value="testing">Testing</TabsTrigger>
            {selectedNode && (
              <TabsTrigger value="history">History</TabsTrigger>
            )}
          </TabsList>
          <TabsContent value="config" className="flex-1 mt-0 min-h-0 overflow-y-auto">
            <CardContent className="p-4">
              {renderForm()}
            </CardContent>
          </TabsContent>
          <TabsContent value="testing" className="flex-1 mt-0 min-h-0 flex flex-col overflow-hidden">
            <div className="px-4 pb-4 pt-0 flex-1 min-h-0 flex flex-col overflow-hidden">
              <SandboxPanel />
            </div>
          </TabsContent>
          {selectedNode && (
            <TabsContent value="history" className="flex-1 mt-0 min-h-0 overflow-y-auto">
              <div className="px-4 pb-4 pt-0">
                <NodeHistoryPanel
                  nodeId={selectedNode.id}
                  history={getNodeHistory(selectedNode.id)}
                />
              </div>
            </TabsContent>
          )}
        </Tabs>
      </Card>
    </div>
  )
}

