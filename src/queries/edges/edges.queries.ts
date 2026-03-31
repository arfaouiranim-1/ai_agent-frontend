import { useQuery } from "@tanstack/react-query";
import { edgeKeys } from "./edges.keys";
import { getEdges } from "@/api/edges.api";

export const useEdges = (
  graphId: number, 
  nodeId: number, 
  pageNumber?: number, 
  pageSize?: number
) => {
  return useQuery({
    queryKey: edgeKeys.detail(graphId, nodeId, pageNumber, pageSize),
    queryFn: () => getEdges(graphId, nodeId, pageNumber, pageSize),
    enabled: !!graphId && !!nodeId,
  });
};

export const useGraphEdges = (graphId: number,nodeId:number) => {
  return useQuery({
    queryKey: edgeKeys.byGraph(graphId),
    
    queryFn: () => getEdges(graphId, nodeId), 
    enabled: !!graphId,
  });
};