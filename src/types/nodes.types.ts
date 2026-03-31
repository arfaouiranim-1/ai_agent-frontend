import { ApiResponse, GraphItem } from "./graphs.types";

export type StartNodeType = {
  id: number;
  type: string;
  graph: GraphItem;
};

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export type StartNodeResponse = ApiResponse<StartNodeType>;
export interface ResponseRPage<T> extends ApiResponse<Page<T>> {}
export type ResponseType = "TEXT" | "DATE" | "NUMBER" | "FILE";

export interface BaseNode {
  id: number;
  type: string;
  graph: GraphItem;
}


export interface QuestionNode extends BaseNode {
  questionText: string;
  responseType?: ResponseType;
}

export interface LLMNode extends BaseNode {
  prompt: string;
}

export interface StatementNode extends BaseNode {
  statement: string;
}

export interface NotificationNode extends BaseNode {}
export interface SubGraphNode extends BaseNode {
  subGraphId: number;
}

export interface FetchDataNode extends BaseNode {
  url: string;
  method: string;
}

export interface DownStream extends BaseNode {
  downstreamType: string;
}
export interface DownStreamNode extends BaseNode {
  downStreamType: "OPEN_PR" | "SUMMARY_PR" | "DECLINE_PR" | "REMINDER_PR";
}

export interface IteratorNode extends BaseNode {
  iteratorType: "ITERATOR_TASK" | "ITERATOR_USER" | "ITERATOR_PR";
}

export type SendType = "SEND_AS_PARAMETER" | "SEND_AS_BODY";


export type ConversationType = "PR_CONVERSATION" | "TASK_CONVERSATION";
export type FetchResponseType =
  | "LIST_ITEMS"
  | "SINGLE_ITEM"
  | "PAGINATED_RESPONSE";

export interface ServiceDetailsForm {
  sendTo?: string;
  sendType?: SendType;
  responseParameterName?: string;
  headers?: Record<string, string>;
}

export interface CreateFetchDataNodeForm {
  fetchServiceUrl: string;
  headers?: Record<string, string>;
  parameters?: Record<string, string>;
}
export interface ConversationNode extends BaseNode {
  conversationType: ConversationType;
  conversationGraphId: number;
  conversationCommitId: number;
}
export interface FetchNode extends BaseNode {
  fetchableType: any;
  responseType: FetchResponseType;
  endpoint: string;
  headers?: Record<string, string>;
}

export interface AnswerNode extends BaseNode {
  questionId: number;
}

export interface NumberAnswerNode extends AnswerNode {
  answer: number;
}

export interface DateAnswerNode extends AnswerNode {
  answerDate: string; 
}

export interface FileAnswerNode extends AnswerNode {
  fileName: string;
  fileUrl: string;
  fileSize: number;
}
