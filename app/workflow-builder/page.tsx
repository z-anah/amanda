"use client"

import React, { useState, useCallback } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ReactFlow,
  Background,
  Controls,
  Node,
  Edge,
  NodeTypes,
  BackgroundVariant,
  NodeChange,
  EdgeChange,
  Connection,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Handle,
  Position,
  NodeProps,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { MiniCard, MiniCardContent } from "@/components/ui/mini-card"

// Custom workflow node with project theme
function ThemedWorkflowNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`bg-card border-2 rounded-lg w-[400px] p-4 shadow-md transition-all ${
        selected ? "border-primary ring-2 ring-primary/20" : "border-border"
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-primary !border-2 !border-background !rounded-full !-top-1.5"
      />
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
          {String(data.step)}
        </span>
        <span className="text-base font-semibold text-foreground">{String(data.title)}</span>
      </div>
      <p className="text-sm text-muted-foreground">{String(data.description)}</p>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-primary !border-2 !border-background !rounded-full !-bottom-1.5"
      />
    </div>
  )
}

const nodeTypes: NodeTypes = { workflowNode: ThemedWorkflowNode }

const workflowElements = [
  {
    title: "Basic Step",
    description: "A simple workflow step",
    template: { title: "New Step", description: "Describe what this step does" },
  },
  {
    title: "Decision Point",
    description: "A branching decision",
    template: { title: "Decision: Choose Path", description: "Make a decision based on conditions" },
  },
  {
    title: "Data Processing",
    description: "Process or transform data",
    template: { title: "Process Data", description: "Transform, validate, or manipulate data" },
  },
  {
    title: "User Input",
    description: "Collect information from user",
    template: { title: "Get User Input", description: "Collect required information from the user" },
  },
]

const initialNodes: Node[] = [
  {
    id: "1",
    position: { x: 400, y: 100 },
    data: { step: 1, title: "Sample Step 1", description: "This is the first step in your workflow" },
    type: "workflowNode",
  },
  {
    id: "2",
    position: { x: 400, y: 250 },
    data: { step: 2, title: "Sample Step 2", description: "This is the second step in your workflow" },
    type: "workflowNode",
  },
]
const initialEdges: Edge[] = [{ id: "e1-2", source: "1", target: "2", type: "default" }]

export default function FlowDemoPage() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes)
  const [edges, setEdges] = useState<Edge[]>(initialEdges)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)

  const selectedNode = nodes.find((n) => n.id === selectedNodeId)
  const selectedNodeConfig = selectedNode ? selectedNode.data : null

  // Node/edge change handlers
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((ns) => applyNodeChanges(changes, ns)),
    []
  )
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((es) => applyEdgeChanges(changes, es)),
    []
  )
  const onConnect = useCallback(
    (params: Connection) => setEdges((es) => addEdge(params, es)),
    []
  )

  // Add node
  const handleAddNode = (nodeData: { title: string; description: string }) => {
    const newId = (Math.max(0, ...nodes.map((n) => parseInt(n.id))) + 1).toString()
    const position = { x: 400, y: 100 + nodes.length * 150 }
    const newNode: Node = {
      id: newId,
      type: "workflowNode",
      position,
      data: { step: nodes.length + 1, ...nodeData },
    }
    setNodes([...nodes, newNode])
    if (nodes.length > 0) {
      setEdges([
        ...edges,
        {
          id: `e${nodes[nodes.length - 1].id}-${newId}`,
          source: nodes[nodes.length - 1].id,
          target: newId,
          type: "default",
        },
      ])
    }
  }

  // Update node config
  const handleUpdateNodeConfig = (newConfig: Record<string, unknown>) => {
    setNodes(
      nodes.map((n) =>
        n.id === selectedNodeId ? { ...n, data: { ...n.data, ...newConfig } } : n
      )
    )
  }

  // Delete node
  const handleDeleteNode = (nodeId: string) => {
    const filteredNodes = nodes.filter((n) => n.id !== nodeId)
    // Reposition and renumber steps
    const newNodes = filteredNodes.map((n, i) => ({
      ...n,
      position: { x: 400, y: 100 + i * 150 },
      data: { ...n.data, step: i + 1 },
    }))
    setNodes(newNodes)
    // Recreate edges
    const newEdges: Edge[] = []
    for (let i = 0; i < newNodes.length - 1; i++) {
      newEdges.push({
        id: `e${newNodes[i].id}-${newNodes[i + 1].id}`,
        source: newNodes[i].id,
        target: newNodes[i + 1].id,
        type: "default",
      })
    }
    setEdges(newEdges)
    setSelectedNodeId(null)
  }

  // Node click
  const handleNodeClick = (nodeId: string) => setSelectedNodeId(nodeId)
  const handleCanvasClick = () => setSelectedNodeId(null)

  // Header actions
  const handleSave = () => alert("Workflow saved!")
  const handleSubmit = () => alert("Workflow submitted!")
  const handlePreview = () => alert("Preview mode activated!")

  const nodeCount = nodes.length
  const statusText = selectedNode
    ? `Selected: ${selectedNode.data.title}`
    : `${nodeCount} nodes in workflow`

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      {/* Action Bar */}
      <div className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-14 items-center justify-between px-8">
          <h1 className="text-xl font-bold text-foreground">Flow Demo</h1>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleSave}>
              Save
            </Button>
            <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50" onClick={handleSubmit}>
              Submit
            </Button>
            <Button onClick={handlePreview}>Preview</Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex relative">
        {/* Left Menu */}
        <aside className="w-72 border-r bg-card p-5 overflow-y-auto">
          <h3 className="text-xl md:text-2xl">Workflow Elements</h3>
          <p className="text-muted-foreground leading-relaxed">Click to add element</p>
          <div className="flex flex-col gap-2 mt-4">
            {workflowElements.map((el) => (
              <MiniCard
                key={el.title}
                className="cursor-pointer hover:bg-accent hover:border-primary transition-colors py-2"
                onClick={() => handleAddNode(el.template)}
              >
                <MiniCardContent>
                  <div className="font-medium">{el.title}</div>
                  <div className="text-xs text-muted-foreground">{el.description}</div>
                </MiniCardContent>
              </MiniCard>
            ))}
          </div>
        </aside>

        {/* Canvas */}
        <div className="flex-1 bg-muted/30">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            minZoom={0.3}
            maxZoom={1.5}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={true}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => handleNodeClick(node.id)}
            onPaneClick={handleCanvasClick}
          >
            <Background color="hsl(var(--primary) / 0.1)" gap={20} variant={BackgroundVariant.Dots} size={1} />
            <Controls position="bottom-right" />
          </ReactFlow>
        </div>

        {/* Right Inspector */}
        {selectedNodeId && selectedNodeConfig && (
          <aside className="w-80 border-l bg-card flex flex-col">
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-lg font-bold text-foreground">Node Inspector</h2>
              <button
                className="text-2xl text-muted-foreground hover:text-foreground transition-colors"
                onClick={handleCanvasClick}
              >
                ×
              </button>
            </div>
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              <div>
                <label className="block font-semibold text-sm mb-1 text-foreground">Step Number</label>
                <Input
                  type="number"
                  min={1}
                  value={selectedNodeConfig.step as number}
                  onChange={(e) =>
                    handleUpdateNodeConfig({ ...selectedNodeConfig, step: parseInt(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-1 text-foreground">Title</label>
                <Input
                  type="text"
                  value={selectedNodeConfig.title as string}
                  onChange={(e) =>
                    handleUpdateNodeConfig({ ...selectedNodeConfig, title: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-1 text-foreground">Description</label>
                <Textarea
                  value={selectedNodeConfig.description as string}
                  onChange={(e) =>
                    handleUpdateNodeConfig({ ...selectedNodeConfig, description: e.target.value })
                  }
                  rows={4}
                />
              </div>
            </div>
            <div className="p-5 border-t">
              <Button
                variant="outline"
                className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => {
                  if (window.confirm("Delete this node?")) handleDeleteNode(selectedNodeId)
                }}
              >
                Delete Node
              </Button>
            </div>
          </aside>
        )}
      </div>

      {/* Status Footer */}
      <div className="border-t bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-12 items-center justify-between px-8">
          <span className="text-sm text-muted-foreground">{statusText}</span>
          <span className="text-xs text-muted-foreground">Flow Demo v1.0</span>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
