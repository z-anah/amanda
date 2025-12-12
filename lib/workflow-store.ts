import { create } from "zustand"

export interface WorkflowStep {
  description: string
  step: number
  title: string
}

export interface WorkflowData {
  data: WorkflowStep[]
  status: string
}

interface WorkflowStore {
  workflowData: WorkflowData | null
  setWorkflowData: (data: WorkflowData) => void
  clearWorkflowData: () => void
}

export const useWorkflowStore = create<WorkflowStore>((set) => ({
  workflowData: null,
  setWorkflowData: (data) => set({ workflowData: data }),
  clearWorkflowData: () => set({ workflowData: null }),
}))
