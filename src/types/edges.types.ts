export type Edge = {
  graphId: number;
  startNodeId: number;
  nextNodeId: number;
};

export interface EdgeListResponse {
  data: Edge[];
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}
