import { Node, Edge } from "@xyflow/react";

export type NodeType =
  | "allNodes"
  | "start"
  | "yesOrNoQuestion"
  | "message"
  | "userInput"
  | "condition"
  | "terminal";

export interface WorkflowNodeData {
  label: string;
  type: string;
  content?: string;
  inputType?: "text" | "email" | "number" | "choice";
  choices?: string[];
  condition?: {
    field: string;
    operator: "equals" | "contains" | "greater" | "less";
    value: string;
  };
}

export type WorkflowEdge = Edge;





const NODE_TYPE_MAP: Record<string, string> = {
  START: "start",
  END: "end",
  NOTIFICATION: "notification",
  YES_NO: "yesOrNoQuestion",
  SINGLE_CHOICE: "singleChoicesQuestion",
  MULTIPLE_CHOICE: "multipleChoicesQuestion",
  F_F_QUESTION: "freeFormQuestion",
  SUBGRAPH: "subGraph",
  STATEMENT: "statement",
  LLM: "llm",
  ITERATOR_NODE: "iterator",
  GOOGLE_TAXONOMY: "googleTaxonomy",
  FETCH_DATA: "fetch",
  DOWNSTREAM: "downStream",
  CREATE_CONVERSATION: "conversation",
  ANSWER: "answer",
};

export interface BackendNode {
  id: string;
  type: string;
  graph: {
    id: number;
    name: string;
    description: string;
  };
  parents: any[];
  connections: any[];
  questionText?: string;
  [key: string]: any;
}

export interface BackendEdge {
  id: number;
  source: number;
  target: number;
  label?: string;
  [key: string]: any;
}

 export type WorkflowNode=BackendNode
