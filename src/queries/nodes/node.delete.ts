import { deleteNodeByID } from "@/api/nodes.delete.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { nodeKeys } from "./nodes.keys";
import { graphCommitsKeys } from "../graphCommits/graphCommits.keys";
import { toast } from "@/hooks/use-toast";

export const useDeleteNode = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ graphId, nodeId }: { graphId: number; nodeId: number }) =>
      deleteNodeByID(graphId, nodeId),

    onSuccess: (_, { graphId }) => {
      queryClient.invalidateQueries({
        queryKey: nodeKeys.byGraph(graphId),
      });
      queryClient.invalidateQueries({
        queryKey: graphCommitsKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: ["edges", graphId],
      });
      toast({
        title: "Node Deleted",
        description: "Nodes successfully deleted",
      });
    },
  });
};
