import {
  createYesOrNoQuestion,
  createSingleChoiceQuestion,
  createMultipleChoiceQuestion,
  createFreeFormQuestionNode,
  createNotificationNode,
  createSubGraph,
  createStatementNode,
  createLLMNode,
  createIteratorNode,
  createGoogleTaxonomyNode,
  createFetchNode,
  createDownStreamNode,
  createConversationNode,
  createTextAnswer,
  createNumberAnswer,
  createFileAnswer,
  createDateAnswer,
} from "@/api/nodes.create.api";

import { createNodeMutation } from "./createNodeMutation";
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
  StatementNode,
} from "@/types/nodes.types";


export const useCreateYesOrNoQuestion = createNodeMutation<
  QuestionNode,
  { graphId: number; questionText: string }
>(({ graphId, questionText }) =>
  createYesOrNoQuestion(graphId, questionText)
);

export const useCreateSingleChoiceQuestion = createNodeMutation<
  QuestionNode,
  { graphId: number; questionText: string; responseType: string }
>(({ graphId, questionText, responseType }) =>
  createSingleChoiceQuestion(graphId, questionText, responseType)
);

export const useCreateMultipleChoiceQuestion = createNodeMutation<
  QuestionNode,
  { graphId: number; questionText: string; responseType: string }
>(({ graphId, questionText, responseType }) =>
  createMultipleChoiceQuestion(graphId, questionText, responseType)
);

export const useCreateFreeFormQuestionNode = createNodeMutation<
  QuestionNode,
  {
    graphId: number;
    questionText: string;
    sendResponse?: boolean;
    serviceDetails: ServiceDetailsForm;
  }
>(({ graphId, questionText, sendResponse, serviceDetails }) =>
  createFreeFormQuestionNode(
    graphId,
    questionText,
    sendResponse,
    serviceDetails
  )
);


export const useCreateStatementNode = createNodeMutation<
  StatementNode,
  { graphId: number; statement: string }
>(({ graphId, statement }) =>
  createStatementNode(graphId, statement)
);

export const useCreateNotificationNode = createNodeMutation<
  NotificationNode,
  { graphId: number }
>(({ graphId }) =>
  createNotificationNode(graphId)
);

export const useCreateLLMNode = createNodeMutation<
  LLMNode,
  { graphId: number; prompt: string }
>(({ graphId, prompt }) =>
  createLLMNode(graphId, prompt)
);


export const useCreateIteratorNode = createNodeMutation<
  IteratorNode,
  { graphId: number; iteratorType: IteratorNode['iteratorType'] }
>(({ graphId, iteratorType }) =>
  createIteratorNode(graphId, iteratorType)
);

export const useCreateGoogleTaxonomyNode = createNodeMutation<
  any,
  { graphId: number }
>(({ graphId }) =>
  createGoogleTaxonomyNode(graphId)
);


export const useCreateSubGraphNode = createNodeMutation<
  StatementNode,
  { graphId: number; commitId: number; subGraphId: number }
>(({ graphId, commitId, subGraphId }) =>
  createSubGraph(graphId, commitId, subGraphId)
);

export const useCreateFetchNode = createNodeMutation<
  FetchNode,
  {
    graphId: number;
    fetchableType: 'FETCH_TASK' | 'FETCH_USER' | 'FETCH_PR';
    responseType: 'LIST_ITEMS' | 'SINGLE_ITEM' | 'PAGINATED_RESPONSE';
    payload: CreateFetchDataNodeForm;
  }
>(({ graphId, fetchableType, responseType, payload }) =>
  createFetchNode(graphId, fetchableType, responseType, payload)
);


export const useCreateDownStreamNode = createNodeMutation<
  DownStreamNode,
  { graphId: number; downStreamType: DownStreamNode['downStreamType'] }
>(({ graphId, downStreamType }) =>
  createDownStreamNode(graphId, downStreamType)
);

export const useCreateConversationNode = createNodeMutation<
  ConversationNode,
  {
    graphId: number;
    conversationType: 'PR_CONVERSATION' | 'TASK_CONVERSATION';
    conversationGraphId: number;
    conversationCommitId: number;
  }
>(({ graphId, conversationType, conversationGraphId, conversationCommitId }) =>
  createConversationNode(
    graphId,
    conversationType,
    conversationGraphId,
    conversationCommitId
  )
);


export const useCreateTextAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; questionId: number; answer: string }
>(({ graphId, questionId, answer }) =>
  createTextAnswer(graphId, questionId, answer)
);

export const useCreateNumberAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; questionId: number; answer: number }
>(({ graphId, questionId, answer }) =>
  createNumberAnswer(graphId, questionId, answer)
);

export const useCreateFileAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; questionId: number; file: File }
>(({ graphId, questionId, file }) =>
  createFileAnswer(graphId, questionId, file)
);

export const useCreateDateAnswer = createNodeMutation<
  AnswerNode,
  { graphId: number; questionId: number; answerDate: string }
>(({ graphId, questionId, answerDate }) =>
  createDateAnswer(graphId, questionId, answerDate)
);
