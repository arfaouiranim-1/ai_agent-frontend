import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createGraph, updateGraph, deleteGraph, getGraphById } from "@/api/graphs.api";
import { graphKeys } from "./graphs.keys";


export const useCreateGraph = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createGraph,
    onSuccess: (graph) => {
      queryClient.invalidateQueries({ queryKey: graphKeys.list() });
    },
  });
};

export const useDuplicateGraph = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (graphId: string) => {
      const graph = await getGraphById(graphId);

      return createGraph({
        name: `${graph.name} (Copy)`,
        description: graph.description,
      });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: graphKeys.list() });
    },
  });
};

export const useUpdateGraph = (graphId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { name: string; description: string }) =>
    updateGraph(graphId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: graphKeys.detail(graphId) });
      queryClient.invalidateQueries({ queryKey: graphKeys.list() });
    },
  });
};

export const useDeleteGraph = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGraph,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: graphKeys.list() });
    },
  });
};
