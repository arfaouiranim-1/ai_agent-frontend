import { useQuery } from '@tanstack/react-query';
import { getGraphs, getGraphById } from '@/api/graphs.api';
import { graphKeys } from './graphs.keys';


export const useGraphs = () => {
  return useQuery({
    queryKey: graphKeys.list(),
    queryFn: getGraphs,
  });
};

export const useGraph = (graphId: string) => {
  return useQuery({
    queryKey: graphKeys.detail(graphId),
    queryFn: () => getGraphById(graphId),
    enabled: !!graphId,
  });
};
