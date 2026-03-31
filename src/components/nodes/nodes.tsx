import React, { memo } from "react";
import type { NodeProps } from "@xyflow/react";
import {
  Play, Square, HelpCircle, CircleDot, CheckSquare, MessageSquare,
  Bell, GitBranch, FileText, Brain, Repeat, Tags, Download,
  ArrowDownCircle, MessagesSquare, Type, File, Hash, Calendar,
} from "lucide-react";
import BaseNode from "./BaseNode";
import { WorkflowNodeData } from "@/types/workflow";


type WNProps = NodeProps & { data: WorkflowNodeData };

const makeNode = (
  title: string,
  icon: React.ElementType,
  color: string,
  opts?: { showSourceHandle?: boolean; showTargetHandle?: boolean }
) =>
  memo(({ id, data, selected }: WNProps) => (
    <BaseNode
      id={id}
      title={title}
      icon={icon as any}
      accentColor={color}
      selected={selected}
      showSourceHandle={opts?.showSourceHandle ?? true}
      showTargetHandle={opts?.showTargetHandle ?? true}
      data={data}
    />
  ));

export const StartNode = makeNode("Start", Play, "#22c55e", { showTargetHandle: false });
export const EndNode = makeNode("End", Square, "#ef4444", { showSourceHandle: false });
export const YesOrNoQuestionNode = makeNode("Yes / No Question", HelpCircle, "#3b82f6");
export const SingleChoicesQuestionNode = makeNode("Single Choice", CircleDot, "#3b82f6");
export const MultipleChoicesQuestionNode = makeNode("Multiple Choices", CheckSquare, "#3b82f6");
export const FreeFormQuestionNode = makeNode("Free Form Question", MessageSquare, "#3b82f6");
export const NotificationNode = makeNode("Notification", Bell, "#f59e0b");
export const SubGraphNode = makeNode("Sub Graph", GitBranch, "#a855f7");
export const StatementNode = makeNode("Statement", FileText, "#6b7280");
export const LLMNode = makeNode("LLM", Brain, "#8b5cf6");
export const IteratorNode = makeNode("Iterator", Repeat, "#14b8a6");
export const GoogleTaxonomyNode = makeNode("Google Taxonomy", Tags, "#22c55e");
export const FetchNode = makeNode("Fetch", Download, "#f97316");
export const DownStreamNode = makeNode("Downstream", ArrowDownCircle, "#6366f1");
export const ConversationNode = makeNode("Conversation", MessagesSquare, "#ec4899");
export const AnswerNode = makeNode("Answer", Type, "#10b981");
// export const FileAnswerNode = makeNode("File Answer", File, "#0ea5e9");
// export const NumberAnswerNode = makeNode("Number Answer", Hash, "#06b6d4");
// export const DateAnswerNode = makeNode("Date Answer", Calendar, "#f43f5e");

export const nodeTypes = {
  start: StartNode,
  end: EndNode,
  yesOrNoQuestion: YesOrNoQuestionNode,
  singleChoicesQuestion: SingleChoicesQuestionNode,
  multipleChoicesQuestion: MultipleChoicesQuestionNode,
  freeFormQuestion: FreeFormQuestionNode,
  notification: NotificationNode,
  subGraph: SubGraphNode,
  statement: StatementNode,
  llm: LLMNode,
  iterator: IteratorNode,
  googleTaxonomy: GoogleTaxonomyNode,
  fetch: FetchNode,
  downStream: DownStreamNode,
  conversation: ConversationNode,
  answer: AnswerNode,
};



export const defaultNodeData: Record<string, () => WorkflowNodeData> = {
  start: () => ({ type: 'start', label: 'Start' }),
  end: () => ({ type: 'end', label: 'End' }),
  yesOrNoQuestion: () => ({
    type: 'yesOrNoQuestion',
    label: 'Yes/No Question',
    questionText: '',
  }),
  singleChoicesQuestion: () => ({
    type: 'singleChoicesQuestion',
    label: 'Single Choice Question',
    responseType: "text",
    questionText: '',
  }),
  multipleChoicesQuestion: () => ({
    type: 'multipleChoicesQuestion',
    label: 'Multiple Choices Question',
    responseType: "text",
    questionText: '',
  }),
  freeFormQuestion: () => ({
    type: 'freeFormQuestion',
    label: 'Free Form Question',
    questionText: '',
    sendResponseToExtranelService: false,
    sendTo: '',
    sendType: "SEND_AS_PARAMETER",
    responseParameterName: '',
    RequestBody: ''
  }),
  notification: () => ({
    type: 'notification',
    label: 'Notification',
  }),
  subGraph: () => ({
    type: 'subGraph',
    label: 'Sub Graph',
    subGraphId: null,
    commitId: null,
  }),
  statement: () => ({
    type: 'statement',
    label: 'Statement',
    statement: '',
  }),
  llm: () => ({
    type: 'llm',
    label: 'LLM',
    prompt: '',
  }),
  iterator: () => ({
    type: 'iterator',
    label: 'Iterator',
    iteratorType: 'ITERATOR_TASK',
  }),
  googleTaxonomy: () => ({
    type: 'googleTaxonomy',
    label: 'Google Taxonomy',
  }),
  fetch: () => ({
    type: 'fetch',
    label: 'Fetch Node',
    fetchableType: 'FETCH_TASK',
    responseType: 'LIST_ITEMS',
    requestBody: '',
    fetchServiceUrl:''
  }),
  downStream: () => ({
    type: 'downStream',
    label: 'DownStream Node',
    downStreamType: 'OPEN_PR',
  }),
  conversation: () => ({
    type: 'conversation',
    label: 'Conversation Node',
    conversationType: 'PR_CONVERSATION',
    conversationGraphId: null,
    conversationCommitId: null,
  }),
  answer: () => ({
    type: 'answer',
    label: 'Answer',
    answer: '',
    answerType:'text',
    questionId: null,
  }),
}