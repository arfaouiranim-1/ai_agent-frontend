import { createNodeMutation } from "./createNodeMutation";
import {
  editQuestionNode,
  editFreeFormQuestion,
  editFetchNode,
  connectNodes,
  editDownStreamNode,
  editConversationNode,
  editTextAnswer,
  editNumberAnswer,
  editDateAnswer,
} from "@/api/nodes.edit.api";
import {
  AnswerNode,
  ConversationNode,
  CreateFetchDataNodeForm,
  DownStreamNode,
  FetchNode,
  QuestionNode,
  ServiceDetailsForm,
} from "@/types/nodes.types";


export const useEditQuestionNode = createNodeMutation<
  QuestionNode,
  { graphId: number; questionId: number; question: string }
>(({ graphId, questionId, question }) =>
  editQuestionNode(graphId, questionId, question)
);

export const useEditFreeFormQuestion = createNodeMutation<
  QuestionNode,
  {
    graphId: number;
    questionId: number;
    questionText: string;
    sendResponse: boolean;
    serviceDetails: ServiceDetailsForm;
  }
>(({ graphId, questionId, questionText, sendResponse, serviceDetails }) =>
  editFreeFormQuestion(graphId, questionId, questionText, sendResponse, serviceDetails)
);


export const useEditFetchNode = createNodeMutation<
  FetchNode,
  {
    graphId: number;
    nodeId: number;
    fetchableType: "FETCH_TASK" | "FETCH_USER" | "FETCH_PR";
    responseType: "LIST_ITEMS" | "SINGLE_ITEM" | "PAGINATED_RESPONSE";
    form: CreateFetchDataNodeForm;
  }
>(({ graphId, nodeId, fetchableType, responseType, form }) =>
  editFetchNode(graphId, nodeId, fetchableType, responseType, form)
);

export const useConnectNodes = createNodeMutation<
  any,
  { graphId: number; startNodeId: number; nextNodeId: number }
>(({ graphId, startNodeId, nextNodeId }) =>
  connectNodes(graphId, startNodeId, nextNodeId)
);


export const useEditDownStreamNode = createNodeMutation<
  DownStreamNode,
  { graphId: number; nodeId: number; downStreamType: DownStreamNode["downStreamType"] }
>(({ graphId, nodeId, downStreamType }) =>
  editDownStreamNode(graphId, nodeId, downStreamType)
);


export const useEditConversationNode = createNodeMutation<
  ConversationNode,
  {
    graphId: number;
    nodeId: number;
    conversationType: "PR_CONVERSATION" | "TASK_CONVERSATION";
    conversationGraphId: number;
    conversationCommitId: number;
  }
>(({ graphId, nodeId, conversationType, conversationGraphId, conversationCommitId }) =>
  editConversationNode(graphId, nodeId, conversationType, conversationGraphId, conversationCommitId)
);


export const useEditTextAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; answerId: number; answer: string }
>(({ graphId, answerId, answer }) =>
  editTextAnswer(graphId, answerId, answer)
);

export const useEditNumberAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; answerId: number; answer: number }
>(({ graphId, answerId, answer }) =>
  editNumberAnswer(graphId, answerId, answer)
);

export const useEditDateAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; answerId: number; answerDate: string }
>(({ graphId, answerId, answerDate }) =>
  editDateAnswer(graphId, answerId, answerDate)
);
