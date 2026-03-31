import { useMutation, useQueryClient } from "@tanstack/react-query";
import { nodeKeys } from "./nodes.keys";
import { graphCommitsKeys } from "../graphCommits/graphCommits.keys";

export function createNodeMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
) {
  return () => {
    const queryClient = useQueryClient();

    return useMutation<TData, unknown, TVariables>({
      mutationFn,
      onSuccess: (_, variables) => {
        const graphId = (variables as any)?.graphId;

        queryClient.invalidateQueries({
          queryKey: graphCommitsKeys.lists(),
        });

        queryClient.invalidateQueries({
          queryKey: graphCommitsKeys.details(),
        });
        if (graphId) {
          queryClient.invalidateQueries({
            queryKey: nodeKeys.byGraph(graphId),
          });
        }
        queryClient.invalidateQueries({
          queryKey: nodeKeys.all,
        });
      },
    });
  };
}
