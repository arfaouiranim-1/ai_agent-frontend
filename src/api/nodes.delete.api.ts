import request from "@/lib/axios";

export const deleteNodeByID = async (
  graphId: number,
  nodeId: number,

): Promise<void> => {
  return request<void>({
    url: `/nodes/delete?graphId=${graphId}&id=${nodeId}`,
    method: 'delete',
  }).then(({ data }) => data);
};
