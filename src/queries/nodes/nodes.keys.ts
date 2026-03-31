import { NodeType } from "@/types/workflow";

export const nodeKeys = {
  all: ['nodes'] as const,
  
  lists: () => [...nodeKeys.all, 'list'] as const,
  
  list: () => [...nodeKeys.lists()] as const,
  
  byGraph: (graphId: number) =>
    [...nodeKeys.all, 'graph', graphId] as const,

  detail: (graphId: number) =>
    [...nodeKeys.byGraph(graphId), 'detail'] as const,

  byType: (
    graphId: number,
    type: NodeType,
    params?: Record<string, any>
  ) =>
    [...nodeKeys.byGraph(graphId), type, params] as const,
};