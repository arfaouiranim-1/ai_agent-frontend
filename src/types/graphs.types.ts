import { Edge } from "./edges.types";
import { BaseNode } from "./nodes.types";

export type ApiResponse<T> = {
  status: string;
  message: string;
  data: T;
};


export type GraphItem = {
  id: string;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
};

export type GraphListResponse = ApiResponse<{
  content: GraphItem[];
}>;

export type GraphResponse = ApiResponse<{
  content: GraphItem;
}>;

export type GetGraphResponse = ApiResponse<GraphItem>;

export type GraphCommits={
  id:number;
  label:string;
  createdAt:number;
}

export type GraphCommitsResponse = ApiResponse<{
  [x: string]: number;
  content: GraphCommits[];
}>;


export type GraphCommitDetails = {
  id: number;
  label: string;
  createdAt: number;
  nodes: BaseNode[];
  edges: Edge[];
};
export type GraphCommitByIdResponse = ApiResponse<GraphCommitDetails>;