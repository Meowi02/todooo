import { z } from "zod";

export const workflowNodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  position: z.tuple([z.number(), z.number()]),
  description: z.string(),
  purpose: z.string(),
  parameters: z.record(z.any()).optional(),
  connections: z.array(z.string()).optional(),
});

export const workflowPhaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  nodes: z.array(workflowNodeSchema),
  order: z.number(),
});

export const workflowSchema = z.object({
  name: z.string(),
  description: z.string(),
  phases: z.array(workflowPhaseSchema),
});

export const checklistStateSchema = z.object({
  nodeId: z.string(),
  completed: z.boolean(),
  timestamp: z.string().optional(),
});

export type WorkflowNode = z.infer<typeof workflowNodeSchema>;
export type WorkflowPhase = z.infer<typeof workflowPhaseSchema>;
export type Workflow = z.infer<typeof workflowSchema>;
export type ChecklistState = z.infer<typeof checklistStateSchema>;
