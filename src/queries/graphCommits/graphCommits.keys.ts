export const graphCommitsKeys = {
  all: ['graphCommits'] as const,

  lists: () => [...graphCommitsKeys.all, 'list'] as const,
  list: (graphId: string, pageNumber?: number, pageSize?: number) =>
    [...graphCommitsKeys.lists(), { graphId, pageNumber, pageSize }] as const,

  details: () => [...graphCommitsKeys.all, 'detail'] as const,
  detail: (graphId: string, commitId: string) =>
    [...graphCommitsKeys.details(), { graphId, commitId }] as const,
};
