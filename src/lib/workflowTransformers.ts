import { BackendEdge, BackendNode, WorkflowNode } from "@/types/workflow";
import { Edge,Node } from "@xyflow/react";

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


export function transformBackendNodesToReactFlow(
  backendNodes: BackendNode[],
): Node[] {
  if (!backendNodes || backendNodes.length === 0) {
    return [];
  }

  return backendNodes.map((node) => {
     let nodeType: string;

    if (node.type === "QUESTION") {
      nodeType = NODE_TYPE_MAP[node.questionType] || node.questionType.toLowerCase();
    } else {
      nodeType = NODE_TYPE_MAP[node.type] || node.type.toLowerCase();
    }
    const position = { x: 0, y: 0 };

    return {
      id: `${node.id}`,
      type: nodeType,
      position,
      data: {
        ...node,
        type: nodeType,
        backendId: node.id,
        isDraft: false,
        questionText: node.questionText || "",
      },
    };
  });
}

export function transformBackendEdgesToReactFlow(
  backendEdges: BackendEdge[],
): Edge[] {
  if (!backendEdges || backendEdges.length === 0) {
    return [];
  }

  return backendEdges.map((edge) => ({
    id: `${edge.id}`,
    source: `${edge.startNodeId}`,
    target: `${edge.targetNodeId}`,
    //  type: 'smoothstep',
    animated: false,
    style: { stroke: "hsl(var(--muted-foreground))", strokeWidth: 2 },
  }));
}
