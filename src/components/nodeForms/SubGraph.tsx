import { Label } from '../ui/label'
import { ConfigPanelProps } from './formProps'
import { useCreateSubGraphNode } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useEffect, useRef, useState } from 'react';
import { useGraphCommits } from '@/queries/graphCommits/graphCommit.queries';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useGraphs } from '@/queries/graphs/graphs.queries';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNode } from '@/queries/nodes/nodes.queries';

const schema = z.object({
  subGraphId: z.number({
    required_error: 'Sub graph is required',
    invalid_type_error: 'Sub graph is required',
  }),
  commitId: z.number({
    required_error: 'Commit is required',
    invalid_type_error: 'Commit is required',
  }),
});

type FormValues = z.infer<typeof schema>;

export default function SubGraphForm({ isEditMode, onCancel, node, handleChange, onUpdate, onClose }: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const { mutate, isPending, isError: isErrorCreate } = useCreateSubGraphNode();
  const { data } = useNode({
    graphId: Number(graphId),
    type: 'subGraph',
    id: node?.id
  })
  const { data: graphs, isLoading: isLoadingGraphs, isError: isErrorGraphs } = useGraphs();
  const [defaultGraphId, setDefaultGraphId] = useState<string>()
  const { data: graphCommits, isPending: isPendingCommitGraph, isError: isErrorCommitGraph } = useGraphCommits({ graphId: defaultGraphId })
  const isInitialized = useRef(false);

  const {
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subGraphId: node.subGraphId || undefined,
      commitId: node.commitId || undefined,
    },
  });

  useEffect(() => {
    isInitialized.current = false;
  }, [node.id]);

  useEffect(() => {
    if (data && isEditMode && !isInitialized.current) {
      setValue("subGraphId", data.subGraphId);
      setValue("commitId", data.commitId);
      handleChange("subGraphId", data.subGraphId);
      handleChange("commitId", data.commitId);
      setDefaultGraphId(data.subGraphId.toString());
      isInitialized.current = true;
    }
  }, [data, isEditMode, setValue, handleChange]);

  useEffect(() => {
    if (!isEditMode && !node.subGraphId && graphs && graphs.length > 0) {
      handleChange("subGraphId", graphs[0].id);
      setValue("subGraphId", Number(graphs[0].id));
      setDefaultGraphId(graphs[0].id.toString());
    } else if (node.subGraphId && !isEditMode) {
      setDefaultGraphId(node.subGraphId.toString());
    }
  }, [graphs, node.subGraphId, isEditMode]);

  useEffect(() => {
    if (!isEditMode && graphCommits && graphCommits?.data?.length > 0) {
      handleChange("commitId", graphCommits[0].id);
      setValue("commitId", graphCommits[0].id);
    }
  }, [defaultGraphId, isEditMode, graphCommits]);

  const handleCancelClick = () => {
    if (isEditMode && data) {
      setValue("subGraphId", data.subGraphId);
      setValue("commitId", data.commitId);
      handleChange("subGraphId", data.subGraphId);
      handleChange("commitId", data.commitId);
      setDefaultGraphId(data.subGraphId.toString());
    } else {
      reset();
    }
    isInitialized.current = false;
    onCancel();
  };

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    handleChange("subGraphId", values.subGraphId);
    handleChange("commitId", values.commitId);

    if (isEditMode) {
      console.log("edit subgraph node")
      onClose();
    } else {
      mutate(
        {
          graphId: Number(graphId),
          subGraphId: values.subGraphId,
          commitId: values.commitId,
        },
        {
          onSuccess: (createdNode) => {
            onUpdate(node.id, {
              isDraft: false,
              backendId: createdNode.id
            });
            onClose();
          },
        }
      );
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      {isErrorCreate && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            Failed to create sub graph node. Please try again.
          </p>
        </div>
      )}

      {isErrorGraphs && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load graphs. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="subGraphId">Sub Graph</Label>
        <Controller
          control={control}
          name="subGraphId"
          render={({ field }) => (
            <Select
              value={field.value?.toString() || ""}
              onValueChange={(v) => {
                const numValue = Number(v);
                field.onChange(numValue);
                handleChange("subGraphId", numValue);
                setDefaultGraphId(v); // Update defaultGraphId when changed
              }}
              disabled={isLoadingGraphs}
            >
              <SelectTrigger className={errors.subGraphId ? 'border-red-500' : ''}>
                <SelectValue placeholder={isLoadingGraphs ? "Loading graphs..." : "Select a graph"} />
              </SelectTrigger>
              <SelectContent>
                {graphs?.map((g: any) => (
                  <SelectItem key={g.id} value={g.id.toString()}>
                    {g.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.subGraphId && (
          <p className="text-sm text-red-500">{errors.subGraphId.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Commit</Label>
        <Controller
          control={control}
          name="commitId"
          render={({ field }) => (
            <Select
              value={field.value?.toString() || ""}
              onValueChange={(v) => {
                const numValue = Number(v);
                field.onChange(numValue);
                handleChange("commitId", numValue);
              }}
              disabled={isPendingCommitGraph || !defaultGraphId}
            >
              <SelectTrigger className={errors.commitId ? 'border-red-500' : ''}>
                <SelectValue placeholder={isPendingCommitGraph ? "Loading commits..." : "Select a commit"} />
              </SelectTrigger>
              <SelectContent>
                {!isPendingCommitGraph ? (
                  <>
                    {graphCommits?.data.content.map((c: any) => (
                      <SelectItem key={c.id} value={c.id.toString()}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </>
                ) : (
                  <>loading...</>
                )}
              </SelectContent>
            </Select>
          )}
        />
        {errors.commitId && (
          <p className="text-sm text-red-500">{errors.commitId.message}</p>
        )}
        {isErrorCommitGraph && (
          <p className="text-sm text-red-500">Failed to load commits. Please try again.</p>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          type="submit"
          className="flex-1"
          disabled={isPending || isLoadingGraphs}
        >
          {isPending ? 'Saving...' : isEditMode ? 'Update' : 'Save'}
        </Button>
        <Button
          type="button"
          onClick={handleCancelClick}
          variant="outline"
          className="flex-1"
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}