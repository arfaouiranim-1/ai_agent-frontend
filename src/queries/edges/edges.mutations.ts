import { useMutation, useQueryClient } from "@tanstack/react-query";
import { edgeKeys } from "./edges.keys";
import { nodeKeys } from "../nodes/nodes.keys";
import { createEdge, deleteEdge } from "@/api/edges.api";
import { useToast } from "@/hooks/use-toast";
import { graphCommitsKeys } from "../graphCommits/graphCommits.keys";

export const useCreateEdge = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({
      graphId,
      startNodeId,
      nextNodeId,
    }: {
      graphId: number;
      startNodeId: number;
      nextNodeId: number;
    }) => createEdge(graphId, startNodeId, nextNodeId),

    onMutate: () => {
      toast({
        title: "Creating connection...",
        description: "Connecting nodes",
      });
    },

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: graphCommitsKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: graphCommitsKeys.details(),
      });

      toast({
        title: "Connection created",
        description: "Nodes successfully connected",
      });
    },

    onError: (error: any) => {
      toast({
        title: "Failed to create connection",
        description: error?.message || "Please try again",
        variant: "destructive",
      });
    },
  });
};


export const useDeleteEdge = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({
      graphId,
      startNodeId,
      nextNodeId,
    }: {
      graphId: number;
      startNodeId: number;
      nextNodeId: number;
    }) => deleteEdge(graphId, startNodeId, nextNodeId),

    onMutate: () => {
      toast({
        title: "Removing connection...",
        description: "Disconnecting nodes",
      });
    },

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: graphCommitsKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: graphCommitsKeys.details(),
      });

      toast({
        title: "Connection removed",
        description: "Nodes successfully disconnected",
      });
    },

    onError: (error: any) => {
      toast({
        title: "Failed to remove connection",
        description: error?.message || "Please try again",
        variant: "destructive",
      });
    },
  });
};
