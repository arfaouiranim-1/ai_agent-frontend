import request from "@/lib/axios";
import { ApiResponse } from "@/types/graphs.types";
import {
  AnswerNode,
  ConversationNode,
  CreateFetchDataNodeForm,
  DownStreamNode,
  FetchNode,
  IteratorNode,
  LLMNode,
  NotificationNode,
  QuestionNode,
  ServiceDetailsForm,
  StartNodeResponse,
  StartNodeType,
  StatementNode,
} from "@/types/nodes.types";

export const createYesOrNoQuestion = async (
  graphId: number,
  questionText: string,
): Promise<QuestionNode> => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/questions/yes-no-question/create?graphId=${graphId}&questionText=${encodeURIComponent(
      questionText,
    )}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createSingleChoiceQuestion = async (
  graphId: number,
  questionText: string,
  responseType: string,
): Promise<QuestionNode> => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/questions/single-choice/create?graphId=${graphId}&questionText=${encodeURIComponent(
      questionText,
    )}&responseType=${responseType}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createMultipleChoiceQuestion = async (
  graphId: number,
  questionText: string,
  responseType: string,
): Promise<QuestionNode> => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/questions/multiple-choices/create?graphId=${graphId}&questionText=${encodeURIComponent(
      questionText,
    )}&responseType=${responseType}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createFreeFormQuestionNode = async (
  graphId: number,
  questionText: string,
  sendResponse?: boolean,
  serviceDetails?: ServiceDetailsForm,
) => {
  return request<ApiResponse<QuestionNode>>({
    url: `/nodes/free-form-questions/create?graphId=${graphId}&questionText=${encodeURIComponent(
      questionText,
    )}&sendResponse=${sendResponse}`,
    method: "post",
    data: serviceDetails,
  }).then(({ data }) => data?.data);
};

export const createNotificationNode = async (
  graphId: number,
): Promise<NotificationNode> => {
  return request<ApiResponse<NotificationNode>>({
    url: `/nodes/notifications/create?graphId=${graphId}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createSubGraph = async (
  graphId: number,
  commitId: number,
  subGraphId: number,
): Promise<StatementNode> => {
  return request<ApiResponse<StatementNode>>({
    url: `/nodes/sub-graph-node/create?graphId=${graphId}&commitId=${commitId}&subGraphId=${subGraphId}`,
    method: "post",
  }).then(({ data }) => data?.data);
};
export const createStatementNode = async (
  graphId: number,
  statement: string,
): Promise<StatementNode> => {
  return request<ApiResponse<StatementNode>>({
    url: `/nodes/statements/create?graphId=${graphId}&statement=${encodeURIComponent(
      statement,
    )}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createLLMNode = async (
  graphId: number,
  prompt: string,
): Promise<LLMNode> => {
  return request<ApiResponse<LLMNode>>({
    url: `/nodes/llm-nodes/create?graphId=${graphId}&prompt=${encodeURIComponent(
      prompt,
    )}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createIteratorNode = async (
  graphId: number,
  iteratorType: IteratorNode["iteratorType"],
): Promise<IteratorNode> => {
  return request<ApiResponse<IteratorNode>>({
    url: `/nodes/iterator-node/create?graphId=${graphId}&iteratorType=${iteratorType}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createGoogleTaxonomyNode = async (
  graphId: number,
): Promise<any> => {
  return request<ApiResponse<any>>({
    url: `/nodes/google-taxonomy-node/create?graphId=${graphId}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createFetchNode = async (
  graphId: number,
  fetchableType: "FETCH_TASK" | "FETCH_USER" | "FETCH_PR",
  responseType: "LIST_ITEMS" | "SINGLE_ITEM" | "PAGINATED_RESPONSE",
  payload: CreateFetchDataNodeForm,
) => {
  return request<ApiResponse<FetchNode>>({
    url: `/nodes/fetch-node/create?graphId=${graphId}&fetchableType=${fetchableType}&responseType=${responseType}`,
    method: "post",
    data: payload,
  }).then(({ data }) => data?.data);
};

export const createDownStreamNode = async (
  graphId: number,
  downStreamType: DownStreamNode["downStreamType"],
): Promise<DownStreamNode> => {
  return request<ApiResponse<DownStreamNode>>({
    url: `/nodes/down-stream/create?graphId=${graphId}&downStreamType=${downStreamType}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createConversationNode = async (
  graphId: number,
  conversationType: "PR_CONVERSATION" | "TASK_CONVERSATION",
  conversationGraphId: number,
  conversationCommitId: number,
) => {
  return request<ApiResponse<ConversationNode>>({
    url: `/nodes/create-conversation-node/create?graphId=${graphId}&conversationType=${conversationType}&conversationGraphId=${conversationGraphId}&conversationCommitId=${conversationCommitId}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createTextAnswer = async (
  graphId: number,
  questionId: number,
  answer: string,
) => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answers/text-answer/create?graphId=${graphId}&questionId=${questionId}&answer=${encodeURIComponent(
      answer,
    )}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createNumberAnswer = async (
  graphId: number,
  questionId: number,
  answer: number,
) => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answers/number-answer/create?graphId=${graphId}&questionId=${questionId}&answer=${answer}`,
    method: "post",
  }).then(({ data }) => data?.data);
};

export const createFileAnswer = async (
  graphId: number,
  questionId: number,
  file: File,
) => {
  const formData = new FormData();
  formData.append("file", file);

  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answers/file-answer/create?graphId=${graphId}&questionId=${questionId}`,
    method: "post",
    data: formData,
  }).then(({ data }) => data?.data);
};

export const createDateAnswer = async (
  graphId: number,
  questionId: number,
  answerDate: string, // ISO: 2025-04-18T21:02:00
) => {
  return request<ApiResponse<AnswerNode>>({
    url: `/nodes/answers/date-answer/create?graphId=${graphId}&questionId=${questionId}&answerDate=${encodeURIComponent(
      answerDate,
    )}`,
    method: "post",
  }).then(({ data }) => data?.data);
};
