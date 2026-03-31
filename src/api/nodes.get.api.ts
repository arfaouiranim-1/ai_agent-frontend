import request from "@/lib/axios";
import { ApiResponse } from "@/types/graphs.types";
import { AnswerNode, ConversationNode, DownStream, DownStreamNode, FetchDataNode, IteratorNode, LLMNode, NotificationNode, Page, QuestionNode, ResponseRPage, StartNodeResponse, StartNodeType, StatementNode, SubGraphNode } from "@/types/nodes.types";

export const getNodes = async (
  graphId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<any> => {
  let url = `nodes?graphId=${graphId}`;
  if (pageNumber) {
    url += `&pageNumber=${pageNumber}`;
  } else if (pageSize) {
    url += `&pageSize=${pageSize}`;
  }
  return request<StartNodeResponse>({
    url:url,
  }).then(({ data }) => data?.data);
};

export const getStartNode = async (graphId:number): Promise<StartNodeType> => {
  return request<StartNodeResponse>({
    url: `/nodes/start-node/get?graphId=${graphId}`,
  }).then(({ data }) =>data?.data );
};

export const getTerminalNode = async (graphId:number): Promise<StartNodeType> => {
  return request<StartNodeResponse>({
    url: `/nodes/terminal-node/get?graphId=${graphId}`,
  }).then(({ data }) =>data?.data );
};





export const getNodeById = async (
  graphId: number,
  id: number,
): Promise<Node> => {
  return request<ApiResponse<Node>>({
    url: `/nodes/get?graphId=${graphId}&id=${id}`,
  }).then(({ data }) => data?.data as Node);
};

export const getStatementNodeById = async (
  graphId: number,
  statementId: number,
): Promise<StatementNode> => {
  return request<ApiResponse<StatementNode>>({
    url: `/nodes/statements/get?graphId=${graphId}&statementId=${statementId}`,
  }).then(({ data }) => data?.data as StatementNode);
};

export const getQuestionsPaginated = async (
  graphId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<QuestionNode>> => {
  const params = new URLSearchParams({ graphId: graphId.toString() });
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  return request<ResponseRPage<QuestionNode>>({
    url: `/nodes/questions?${params.toString()}`,
  }).then(({ data }) => data?.data as Page<QuestionNode>);
};

export const getQuestionById = async (
  graphId: number,
  questionId: number,
): Promise<QuestionNode> => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/questions/get?graphId=${graphId}&questionId=${questionId}`,
  }).then(({ data }) => data?.data as QuestionNode);
};

export const getNotificationNodeById = async (
  graphId: number,
  nodeId: number,
): Promise<NotificationNode> => {
  return request<ApiResponse<NotificationNode>>({
    url: `/nodes/notifications/get?graphId=${graphId}&nodeId=${nodeId}`,
  }).then(({ data }) => data?.data as NotificationNode);
};

export const getLLMNodeById = async (
  graphId: number,
  llmNodeId: number,
): Promise<LLMNode> => {
  return request<ApiResponse<LLMNode>>({
    url: `/nodes/llm-nodes/get?graphId=${graphId}&llmNodeId=${llmNodeId}`,
  }).then(({ data }) => data?.data as LLMNode);
};

export const getIteratorNode = async (
  id: number,
  graphId: number,
): Promise<IteratorNode> => {
  return request<ApiResponse<IteratorNode>>({
    url: `/nodes/iterators?id=${id}&graphId=${graphId}`,
  }).then(({ data }) => data?.data as IteratorNode);
};

export const getGoogleTaxonomyNode = async (
  graphId: number,
  googleTaxonomyNodeId: number,
): Promise<any> => {
  return request<ApiResponse<any>>({
    url: `/nodes/google-taxonomy-node/get?graphId=${graphId}&googleTaxonomyNodeId=${googleTaxonomyNodeId}`,
  }).then(({ data }) => data?.data as any);
};

export const getSubGraphNodeById = async (
  graphId: number,
  nodeId: number,
): Promise<SubGraphNode> => {
  return request<ApiResponse<SubGraphNode>>({
    url: `/nodes/sub-graph-node/get?graphId=${graphId}&nodeId=${nodeId}`,
  }).then(({ data }) => data?.data as SubGraphNode);
};

export const getFetchNodeById = async (
  graphId: number,
  id: number,
): Promise<FetchDataNode> => {
  return request<ApiResponse<FetchDataNode>>({
    url: `/nodes/fetch-node/get?graphId=${graphId}&id=${id}`,
  }).then(({ data }) => data?.data as FetchDataNode);
};

export const getConnectedNodes = async (
  graphId: number,
  nodeId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<Node>> => {
  const params = new URLSearchParams({
    graphId: graphId.toString(),
    nodeId: nodeId.toString(),
  });
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  return request<ResponseRPage<Node>>({
    url: `/nodes/edge/connected-nodes?${params.toString()}`,
  }).then(({ data }) => data?.data as Page<Node>);
};

export const getDownStreamNodesPaginated = async (
  graphId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<DownStream>> => {
  const params = new URLSearchParams({ graphId: graphId.toString() });
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  return request<ResponseRPage<DownStream>>({
    url: `/nodes/down-stream?${params.toString()}`,
  }).then(({ data }) => data?.data as Page<DownStream>);
};

export const getDownStreamById = async (
  graphId: number,
  nodeId: number,
): Promise<ApiResponse<DownStreamNode>> => {
  return request<ApiResponse<DownStreamNode>>({
    url: `/nodes/down-stream/get?graphId=${graphId}&nodeId=${nodeId}`,
  }).then(({ data }) => data );
};

export const getFreeFormQuestionsPaginated = async (
  graphId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<any>> => {
  const params = new URLSearchParams({ graphId: graphId.toString() });
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  return request<ResponseRPage<any>>({
    url: `/nodes/free-form-questions?${params.toString()}`,
  }).then(({ data }) => data?.data as Page<any>);
};

export const getFreeFormQuestionById = async (
  graphId: number,
  questionId: number,
): Promise<any> => {
  return request<ApiResponse<any>>({
    url: `/nodes/free-form-questions/get?graphId=${graphId}&questionId=${questionId}`,
  }).then(({ data }) => data?.data as any);
};

export const getAllConversationNodes = async (
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<ConversationNode>> => {
  const params = new URLSearchParams();
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  const url = params.toString() 
    ? `/nodes/create-conversation-node?${params.toString()}`
    : `/nodes/create-conversation-node`;
  
  return request<ResponseRPage<ConversationNode>>({
    url,
  }).then(({ data }) => data?.data as Page<ConversationNode>);
};

export const getConversationNodeById = async (
  id: number,
): Promise<ConversationNode> => {
  return request<ApiResponse<ConversationNode>>({
    url: `/nodes/create-conversation-node/get?id=${id}`,
  }).then(({ data }) => data?.data as ConversationNode);
};

export const getAnswers = async (
  questionId: number,
  graphId: number,
  pageNumber?: number,
  pageSize?: number,
): Promise<Page<AnswerNode>> => {
  const params = new URLSearchParams({
    questionId: questionId.toString(),
    graphId: graphId.toString(),
  });
  
  if (pageNumber) params.append('pageNumber', pageNumber.toString());
  if (pageSize) params.append('pageSize', pageSize.toString());
  
  return request<ResponseRPage<AnswerNode>>({
    url: `/nodes/answers?${params.toString()}`,
  }).then(({ data }) => data?.data as Page<AnswerNode>);
};

export const getAnswerById = async (
  graphId: number,
  questionId: number,
  id: number,
): Promise<AnswerNode> => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answers/get?graphId=${graphId}&questionId=${questionId}&id=${id}`,
  }).then(({ data }) => data?.data as AnswerNode);
};
