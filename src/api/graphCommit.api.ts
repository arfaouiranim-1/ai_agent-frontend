import request from "@/lib/axios";
import { ApiResponse, GetGraphResponse, GraphCommitDetails, GraphCommitsResponse, GraphItem, GraphListResponse } from "@/types/graphs.types";

export const getGraphCommits = async (
  graphId: string,
  pageNumber?: number,
  pageSize?: number,
): Promise<GraphCommitsResponse> => {
    let url=`/graph-commits?graphId=${graphId}`
    if(pageNumber!==undefined){
        url+=`&pageNumber=${pageNumber}`
    }
    if(pageSize !==undefined){
        url+=`&pageSize=${pageSize}`
    }
  return request<GraphCommitsResponse>({
    url: url,
  }).then(({ data }) => data);
};

export const getGraphCommitById = async (graphId: string,commitId:string): Promise<GraphCommitDetails> => {
  return request<ApiResponse<GraphCommitDetails>>({
    url: `graph-commits/get?graphId=${graphId}&commitId=${commitId}`,
  }).then(({ data }) => data?.data);
};
