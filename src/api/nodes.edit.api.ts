import request from "@/lib/axios";
import { Edge } from "@/types/edges.types";
import { ApiResponse } from "@/types/graphs.types";
import {
  AnswerNode,
  ConversationNode,
  CreateFetchDataNodeForm,
  DownStreamNode,
  FetchNode,
  QuestionNode,
  ServiceDetailsForm,
} from "@/types/nodes.types";

export const editQuestionNode = async (
  graphId: number,
  questionId: number,
  question: string,
): Promise<QuestionNode> => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/questions/edit?graphId=${graphId}&questionId=${questionId}&question=${encodeURIComponent(
      question,
    )}`,
    method: "put",
  }).then(({ data }) => data?.data);
};

export const editFreeFormQuestion = async (
  graphId: number,
  questionId: number,
  questionText: string,
  sendResponse: boolean,
  serviceDetails: ServiceDetailsForm,
) => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/free-form-questions/edit?graphId=${graphId}&questionId=${questionId}&questionText=${encodeURIComponent(
      questionText,
    )}&sendResponse=${sendResponse}`,
    method: "put",
    data: serviceDetails,
  }).then(({ data }) => data?.data);
};



export const editFetchNode = async (
  graphId: number,
  nodeId: number,
  fetchableType: "FETCH_TASK" | "FETCH_USER" | "FETCH_PR",
  responseType: "LIST_ITEMS" | "SINGLE_ITEM" | "PAGINATED_RESPONSE",
  form: CreateFetchDataNodeForm,
): Promise<FetchNode> => {
  return request<ApiResponse<FetchNode>>({
    url: `/nodes/fetch-node/edit?graphId=${graphId}&nodeId=${nodeId}&fetchableType=${fetchableType}&responseType=${responseType}`,
    method: "put",
    data: form,
  }).then(({ data }) => data?.data);
};



export const connectNodes = async (
  graphId: number,
  startNodeId: number,
  nextNodeId: number,
) => {
  return request<ApiResponse<Edge>>({
    url: `/nodes/edge/connect?graphId=${graphId}&startNodeId=${startNodeId}&nextNodeId=${nextNodeId}`,
    method: "put",
  }).then(({ data }) => data?.data);
};



export const editDownStreamNode = async (
  graphId: number,
  nodeId: number,
  downStreamType:
    | "OPEN_PR"
    | "SUMMARY_PR"
    | "DECLINE_PR"
    | "REMINDER_PR",
): Promise<DownStreamNode> => {
  return request<ApiResponse<DownStreamNode>>({
    url: `/nodes/down-stream/edit?graphId=${graphId}&nodeId=${nodeId}&downStreamType=${downStreamType}`,
    method: "put",
  }).then(({ data }) => data?.data);
};


export const editConversationNode = async (
  graphId: number,
  nodeId: number,
  conversationType: "PR_CONVERSATION" | "TASK_CONVERSATION",
  conversationGraphId: number,
  conversationCommitId: number,
): Promise<ConversationNode> => {
  return request<ApiResponse<ConversationNode>>({
    url: `/nodes/create-conversation-node/edit?graphId=${graphId}&nodeId=${nodeId}&conversationType=${conversationType}&conversationGraphId=${conversationGraphId}&conversationCommitId=${conversationCommitId}`,
    method: "put",
  }).then(({ data }) => data?.data);
};



export const editTextAnswer = async (
  graphId: number,
  answerId: number,
  answer: string,
): Promise<AnswerNode> => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answer/text-answer/edit?graphId=${graphId}&answerId=${answerId}&answer=${encodeURIComponent(
      answer,
    )}`,
    method: "put",
  }).then(({ data }) => data?.data);
};

export const editNumberAnswer = async (
  graphId: number,
  answerId: number,
  answer: number,
): Promise<AnswerNode> => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answer/number-answer/edit?graphId=${graphId}&answerId=${answerId}&answer=${answer}`,
    method: "put",
  }).then(({ data }) => data?.data);
};

export const editDateAnswer = async (
  graphId: number,
  answerId: number,
  answerDate: string, 
): Promise<AnswerNode> => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answer/date-answer/edit?graphId=${graphId}&answerId=${answerId}&answerDate=${encodeURIComponent(
      answerDate,
    )}`,
    method: "put",
  }).then(({ data }) => data?.data);
};
