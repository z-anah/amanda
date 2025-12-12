"use client"

import React, { useState, useCallback, useEffect, useRef } from "react"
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
import { useWorkflowStore } from "@/lib/workflow-store"
import { Plus } from "lucide-react"

// Custom workflow node with project theme
function AmandaNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`bg-card border-2 rounded-lg w-[400px] p-4 shadow-md transition-all min-h-[70px] ${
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

// Remove workflowElements and dropdown, just a button
function AddStepNode({ data }: NodeProps) {
  return (
    <div className="bg-card/50 border-2 border-dashed border-muted-foreground/30 rounded-lg w-[400px] p-4 transition-all hover:border-primary/50 hover:bg-card/80">
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background !rounded-full !-top-1.5"
      />
      <Button
        variant="outline"
        className="w-full border-dashed border-muted-foreground/50 text-muted-foreground hover:text-foreground hover:border-primary"
        onClick={() => (data.onAddNode as (template: { title: string; description: string }) => void)({ title: "[Your Title]", description: "[Your Description]" })}
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Step
      </Button>
    </div>
  )
}

const nodeTypes: NodeTypes = { workflowNode: AmandaNode, addStepNode: AddStepNode }

const ADD_NODE_ID = "add-step-node"

export default function FlowDemoPage() {
  // Add state for workflow title
  const [workflowTitle, setWorkflowTitle] = useState("[Workflow Title]")

  // Resizable panel state
  const [leftWidth, setLeftWidth] = useState(288) // 72 * 4 = 288px (w-72)
  const [rightWidth, setRightWidth] = useState(500)
  const [isResizing, setIsResizing] = useState<"left" | "right" | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle mouse move for resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()

      if (isResizing === "left") {
        const newWidth = e.clientX - containerRect.left
        setLeftWidth(Math.max(300, Math.min(500, newWidth)))
      } else if (isResizing === "right") {
        const newWidth = containerRect.right - e.clientX
        setRightWidth(Math.max(400, Math.min(700, newWidth)))
      }
    }

    const handleMouseUp = () => {
      setIsResizing(null)
    }

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = "col-resize"
      document.body.style.userSelect = "none"
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }
  }, [isResizing])

  // Helper to get workflow nodes (excluding add-node)
  const getWorkflowNodes = (allNodes: Node[]) => allNodes.filter((n) => n.id !== ADD_NODE_ID)

  // Helper to create the add-step node
  const createAddNode = (yPosition: number, onAddNode: (template: { title: string; description: string }) => void): Node => ({
    id: ADD_NODE_ID,
    type: "addStepNode",
    position: { x: 400, y: yPosition },
    data: { onAddNode }, // Remove workflowElements from data
    selectable: false,
    draggable: false,
  })

  const [nodes, setNodes] = useState<Node[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const workflowData = useWorkflowStore((state) => state.workflowData)

  // Initialize nodes from workflowData
  useEffect(() => {
    if (!workflowData?.data || workflowData.data.length === 0) return

    const workflowNodes: Node[] = workflowData.data.map((item, index) => ({
      id: String(index + 1),
      position: { x: 400, y: 100 + index * 150 },
      data: { step: item.step, title: item.title, description: item.description },
      type: "workflowNode",
    }))

    const lastNode = workflowNodes[workflowNodes.length - 1]
    const addNodeY = lastNode ? lastNode.position.y + 150 : 100

    const addNode = createAddNode(addNodeY, handleAddNode)
    setNodes([...workflowNodes, addNode])

    // Create edges between workflow nodes
    const newEdges: Edge[] = []
    for (let i = 0; i < workflowNodes.length - 1; i++) {
      newEdges.push({
        id: `e${workflowNodes[i].id}-${workflowNodes[i + 1].id}`,
        source: workflowNodes[i].id,
        target: workflowNodes[i + 1].id,
        type: "default",
      })
    }

    // Connect last node to add-node
    if (lastNode) {
      newEdges.push({
        id: `e${lastNode.id}-${ADD_NODE_ID}`,
        source: lastNode.id,
        target: ADD_NODE_ID,
        type: "default",
        style: { strokeDasharray: "5,5", opacity: 0.5 },
      })
    }
    setEdges(newEdges)
  }, [workflowData])

  // Log workflow data from store for testing
  useEffect(() => {
    if (workflowData) {
      console.log("[workflow-builder] Workflow data from store:", workflowData)
    }
  }, [workflowData])

  const selectedNode = nodes.find((n) => n.id === selectedNodeId && n.id !== ADD_NODE_ID)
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

  // Add node - insert before add-step-node
  const handleAddNode = useCallback((nodeData: { title: string; description: string }) => {
    setNodes((currentNodes) => {
      const workflowNodes = getWorkflowNodes(currentNodes)
      const newId = (Math.max(0, ...workflowNodes.map((n) => parseInt(n.id))) + 1).toString()
      const position = { x: 400, y: 100 + workflowNodes.length * 150 }

      const newNode: Node = {
        id: newId,
        type: "workflowNode",
        position,
        data: { step: workflowNodes.length + 1, ...nodeData },
      }

      // Update add-node position
      const addNodeY = position.y + 150
      const updatedAddNode = createAddNode(addNodeY, handleAddNode)

      return [...workflowNodes, newNode, updatedAddNode]
    })

    setEdges((currentEdges) => {
      setNodes((currentNodes) => {
        const workflowNodes = getWorkflowNodes(currentNodes)
        const newEdges: Edge[] = []

        // Create edges between workflow nodes
        for (let i = 0; i < workflowNodes.length - 1; i++) {
          newEdges.push({
            id: `e${workflowNodes[i].id}-${workflowNodes[i + 1].id}`,
            source: workflowNodes[i].id,
            target: workflowNodes[i + 1].id,
            type: "default",
          })
        }

        // Connect last workflow node to add-node
        if (workflowNodes.length > 0) {
          const lastNode = workflowNodes[workflowNodes.length - 1]
          newEdges.push({
            id: `e${lastNode.id}-${ADD_NODE_ID}`,
            source: lastNode.id,
            target: ADD_NODE_ID,
            type: "default",
            style: { strokeDasharray: "5,5", opacity: 0.5 },
          })
        }

        setEdges(newEdges)
        return currentNodes
      })
      return currentEdges
    })
  }, [])

  // Update add-node with latest handler when nodes change
  useEffect(() => {
    setNodes((currentNodes) => {
      const hasAddNode = currentNodes.some((n) => n.id === ADD_NODE_ID)
      if (!hasAddNode) return currentNodes

      return currentNodes.map((n) =>
        n.id === ADD_NODE_ID
          ? { ...n, data: { ...n.data, onAddNode: handleAddNode } }
          : n
      )
    })
  }, [handleAddNode])

  // Update node config
  const handleUpdateNodeConfig = (newConfig: Record<string, unknown>) => {
    setNodes(
      nodes.map((n) =>
        n.id === selectedNodeId ? { ...n, data: { ...n.data, ...newConfig } } : n
      )
    )
  }

  // Delete node - updated to maintain add-node
  const handleDeleteNode = (nodeId: string) => {
    if (nodeId === ADD_NODE_ID) return // Prevent deleting add-node

    const workflowNodes = getWorkflowNodes(nodes).filter((n) => n.id !== nodeId)

    // Reposition and renumber steps
    const newWorkflowNodes = workflowNodes.map((n, i) => ({
      ...n,
      position: { x: 400, y: 100 + i * 150 },
      data: { ...n.data, step: i + 1 },
    }))

    // Update add-node position
    const addNodeY = newWorkflowNodes.length > 0
      ? newWorkflowNodes[newWorkflowNodes.length - 1].position.y + 150
      : 100
    const updatedAddNode = createAddNode(addNodeY, handleAddNode)

    setNodes([...newWorkflowNodes, updatedAddNode])

    // Recreate edges
    const newEdges: Edge[] = []
    for (let i = 0; i < newWorkflowNodes.length - 1; i++) {
      newEdges.push({
        id: `e${newWorkflowNodes[i].id}-${newWorkflowNodes[i + 1].id}`,
        source: newWorkflowNodes[i].id,
        target: newWorkflowNodes[i + 1].id,
        type: "default",
      })
    }

    // Connect to add-node
    if (newWorkflowNodes.length > 0) {
      const lastNode = newWorkflowNodes[newWorkflowNodes.length - 1]
      newEdges.push({
        id: `e${lastNode.id}-${ADD_NODE_ID}`,
        source: lastNode.id,
        target: ADD_NODE_ID,
        type: "default",
        style: { strokeDasharray: "5,5", opacity: 0.5 },
      })
    }

    setEdges(newEdges)
    setSelectedNodeId(null)
  }

  // Node click - prevent selecting add-node
  const handleNodeClick = (nodeId: string) => {
    if (nodeId !== ADD_NODE_ID) {
      setSelectedNodeId(nodeId)
    }
  }
  const handleCanvasClick = () => setSelectedNodeId(null)

  // Header actions
  const handleSave = () => alert("Workflow saved!")
  const handleSubmit = () => alert("Workflow submitted!")
  const handlePreview = () => alert("Preview mode activated!")

  const nodeCount = getWorkflowNodes(nodes).length
  const statusText = selectedNode
    ? `Selected: ${selectedNode.data.title}`
    : `${nodeCount} nodes in workflow`

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      {/* Action Bar */}
      <div className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-14 items-center justify-between px-8">
          {/* Editable workflow title */}
          <input
            type="text"
            value={workflowTitle}
            onChange={e => setWorkflowTitle(e.target.value)}
            className="text-xl font-bold text-foreground outline-none bg-transparent border-none p-0 m-0 w-auto"
            style={{ width: `${Math.max(12, workflowTitle.length + 2)}ch` }}
            aria-label="Workflow Title"
          />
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
      <div className="flex-1 flex relative" ref={containerRef}>
        {/* Left Menu */}
        <aside
          className="border-r bg-card p-5 overflow-y-auto flex-shrink-0"
          style={{ width: leftWidth }}
        >
          <form
            className="flex flex-col gap-4"
            onSubmit={e => {
              e.preventDefault()
              // You can handle the submit logic here
              alert("Submitted!")
            }}
          >
            <div>
              <label className="block font-semibold text-sm mb-1 text-foreground" htmlFor="name-input">
                Name
              </label>
              <Input id="name-input" type="text" placeholder="Enter your name" required />
            </div>
            <div>
              <label className="block font-semibold text-sm mb-1 text-foreground" htmlFor="email-input">
                Email
              </label>
              <Input id="email-input" type="email" placeholder="Enter your email" required />
            </div>
            <Button type="submit">Submit</Button>
          </form>
        </aside>

        {/* Left Resize Handle */}
        <div
          className="w-1 hover:w-1.5 bg-transparent hover:bg-primary/50 cursor-col-resize transition-all flex-shrink-0"
          onMouseDown={() => setIsResizing("left")}
        />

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

        {/* Right Resize Handle */}
        {selectedNodeId && selectedNodeConfig && (
          <div
            className="w-1 hover:w-1.5 bg-transparent hover:bg-primary/50 cursor-col-resize transition-all flex-shrink-0"
            onMouseDown={() => setIsResizing("right")}
          />
        )}

        {/* Right Inspector */}
        {selectedNodeId && selectedNodeConfig && (
          <aside
            className="border-l bg-card flex flex-col flex-shrink-0"
            style={{ width: rightWidth }}
          >
            <div className="flex justify-between items-center p-5 border-b">
              <h3 className="text-xl md:text-2xl">Edit Step</h3>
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
