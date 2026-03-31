import { useQuery } from "@tanstack/react-query";
import { graphCommitsKeys } from "./graphCommits.keys";
import { getGraphCommitById, getGraphCommits } from "@/api/graphCommit.api";

interface UseGraphCommitsParams {
  graphId: string;
  pageNumber?: number;
  pageSize?: number;
}

export const useGraphCommits = ({
  graphId,
  pageNumber,
  pageSize,
}: UseGraphCommitsParams) => {
  return useQuery({
    queryKey: graphCommitsKeys.list(graphId, pageNumber, pageSize),
    queryFn: () => getGraphCommits(graphId, pageNumber, pageSize),
    enabled: !!graphId,
    // keepPreviousData: true,
  });
};

export const useGraphCommitById = (graphId: string, commitId: string) => {
  return useQuery({
    queryKey: graphCommitsKeys.detail(graphId, commitId),
    queryFn: () => getGraphCommitById(graphId, commitId),
    enabled: !!graphId && !!commitId,
  });
};
