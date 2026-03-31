export const edgeKeys = {
  all: ["edges"] as const,
  
  byGraph: (graphId: number) => 
    [...edgeKeys.all, 'graph', graphId] as const,
  
  detail: (graphId: number, nodeId: number, pageNumber?: number, pageSize?: number) =>
    [...edgeKeys.byGraph(graphId), 'node', nodeId, pageNumber, pageSize] as const,
};