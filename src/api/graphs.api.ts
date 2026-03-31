import request from "@/lib/axios";
import {
  ApiResponse,
  GetGraphResponse,
  GraphItem,
  GraphListResponse,
  GraphResponse,
} from "@/types/graphs.types";

export type CreateGraphPayload = {
  name: string;
  description: string;
};

export type UpdateGraphPayload = {
  name: string;
  description: string;
};

export const createGraph = async (
  payload: CreateGraphPayload,
): Promise<GraphItem> => {
  return request<GraphResponse>({
    url: `/graph/create?name=${payload.name}&description=${payload.description}`,
    method: "post",
  }).then(({ data }) => data?.data.content);
};

export const updateGraph = async (
  graphId: string,
  payload: UpdateGraphPayload,
): Promise<GraphItem> => {
  return request<GraphResponse>({
    url: `/graph/edit?id=${graphId}&name=${payload.name}&description=${payload.description}`,
    method: "put",
  }).then(({ data }) => data?.data.content);
};

export const deleteGraph = async (graphId: string): Promise<void> => {
  return request<ApiResponse<null>>({
    url: `/graph/delete?id=${graphId}`,
    method: "delete",
  }).then(({ data }) => data?.data);
};

export const getGraphs = async (): Promise<GraphItem[]> => {
  return request<GraphListResponse>({
    url: "/graph",
  }).then(({ data }) => data?.data.content);
};

export const getGraphById = async (graphId: string): Promise<GraphItem> => {
  return request<GetGraphResponse>({
    url: `/graph/get?id=${graphId}`,
  }).then(({ data }) => data?.data);
};
