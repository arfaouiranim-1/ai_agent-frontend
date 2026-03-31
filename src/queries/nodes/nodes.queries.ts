import { useQuery } from "@tanstack/react-query";
import { nodeApiByType } from "./nodes.api.map";
import { nodeKeys } from "./nodes.keys";

interface UseNodeParams {
  graphId?: number;
  type: keyof typeof nodeApiByType;
  id?: number;
  questionId?: number;
  pageNumber?: number;
  pageSize?: number;
}

export const useNode = ({
  graphId,
  type,
  id,
  questionId,
  pageNumber,
  pageSize,
}: UseNodeParams) => {
  return useQuery({
    queryKey: nodeKeys.byType(graphId || 0, type, {
      id,
      questionId,
      pageNumber,
      pageSize,
    }),
    queryFn: () => {
      const apiFn = nodeApiByType[type];

      if (!apiFn) {
        throw new Error(`No API found for node type: ${type}`);
      }

      switch (type) {
        case "allNodes":
        case "questions":
        case "downstream":
          return apiFn(graphId, pageNumber, pageSize);
       
          case "conversations":
          return apiFn(pageNumber, pageSize);
        case "answers":
          return apiFn(questionId, graphId, pageNumber, pageSize);

        case "answerById":
          return apiFn(graphId, questionId, id);

        case "nodeById":
        case "question":
        case "notification":
        case "llm":
        case "subGraph":
        case "fetchData":
        case "downstreamById":
          return apiFn(graphId, id);

        case "statements":
          return apiFn(graphId, id);

        case "iterator":
          return apiFn(id, graphId);

        case "conversation":
          return apiFn(id);

        case "freeFormQuestionById":
          return apiFn(graphId, questionId);

        case "start":
        case "terminal":
          return apiFn(graphId);

        default:
          return apiFn(graphId, id, pageNumber, pageSize);
      }
    },
    enabled: !!type,
  });
};
