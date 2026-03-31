import {
  getAllConversationNodes,
  getAnswerById,
  getAnswers,
  getConversationNodeById,
  getDownStreamById,
  getDownStreamNodesPaginated,
  getFetchNodeById,
  getFreeFormQuestionById,
  getGoogleTaxonomyNode,
  getIteratorNode,
  getLLMNodeById,
  getNodeById,
  getNodes,
  getNotificationNodeById,
  getQuestionById,
  getQuestionsPaginated,
  getStartNode,
  getStatementNodeById,
  getSubGraphNodeById,
  getTerminalNode,
} from "@/api/nodes.get.api";
import FreeFormQuestion from "@/components/nodeForms/FreeFormQuestion";


export const nodeApiByType: Record<any, Function> = {
  allNodes: getNodes,//
  nodeById: getNodeById,//
  start: getStartNode,
  terminal: getTerminalNode,
  statements: getStatementNodeById,
  question: getQuestionById,//
  questions: getQuestionsPaginated,//
  notification: getNotificationNodeById,//
  llm: getLLMNodeById,//
  iterator: getIteratorNode,//
  googleTaxonomy: getGoogleTaxonomyNode,
  subGraph: getSubGraphNodeById,//
  fetchData: getFetchNodeById,//
  downstream: getDownStreamNodesPaginated,//
  downstreamById: getDownStreamById,//
  freeFormQuestion: FreeFormQuestion,
  freeFormQuestionById: getFreeFormQuestionById,
  conversations: getAllConversationNodes,//
  conversation: getConversationNodeById,//
  answers: getAnswers,//
  answerById: getAnswerById,
};
