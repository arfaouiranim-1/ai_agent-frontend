import request from "@/lib/axios";
import { Edge, EdgeListResponse } from "@/types/edges.types";
import { ApiResponse } from "@/types/graphs.types";

export const getEdges = async (
  graphId: number,
  nodeId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<any> => {
  let url = `/nodes/edge/connected-nodes?graphId=${graphId}&nodeId=${nodeId}`;
  if (pageNumber !== undefined) {
    url += `&${pageNumber}`;
  } else if (pageSize !== undefined) {
    url += `&${pageSize}`;
  }
  return request<EdgeListResponse>({
    url: url,
  }).then(({ data }) => data?.data);
};

export const createEdge = async (
  graphId: number,
  startNodeId: number,
  nextNodeId: number,
) => {
  return request<ApiResponse<Edge>>({
    url: `/nodes/edge/connect?graphId=${graphId}&startNodeId=${startNodeId}&nextNodeId=${nextNodeId}`,
    method: "put",
  }).then(({ data }) => data?.data);
};

export const deleteEdge = async (
  graphId: number,
  startNodeId: number,
  nextNodeId: number,
) => {
  return request<string>({
    url: `/nodes/edge/disconnect?graphId=${graphId}&startNodeId=${startNodeId}&nextNodeId=${nextNodeId}`,
    method: "delete",
  }).then(({ data }) => data);
};
