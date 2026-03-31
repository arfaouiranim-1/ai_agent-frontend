import { Label } from '../ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../ui/select'
import { ConfigPanelProps } from './formProps'
import { useCreateConversationNode } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useEditConversationNode } from '@/queries/nodes/nodes.editMutations';
import { useGraphs } from '@/queries/graphs/graphs.queries';
import { useEffect, useState } from 'react';
import { useGraphCommits } from '@/queries/graphCommits/graphCommit.queries';
import { z } from 'zod';

const conversationFormSchema = z.object({
  conversationType: z.enum(['PR_CONVERSATION', 'TASK_CONVERSATION'], {
    required_error: 'Conversation type is required',
  }),
  conversationGraphId: z.number({
    required_error: 'Conversation graph is required',
    invalid_type_error: 'Conversation graph is required',
  }),
  conversationCommitId: z.number({
    required_error: 'Conversation commit is required',
    invalid_type_error: 'Conversation commit is required',
  }),
});

type ConversationFormData = z.infer<typeof conversationFormSchema>;

export default function ConversationForm({isEditMode, onCancel, onClose, onUpdate, node, handleChange }: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const { mutate, isPending,isError:isErrorSubmit } = useCreateConversationNode();
  const {mutate:editNode,isPending:isPendingEdit,isError:isErrorEdit}=useEditConversationNode()
  const { data: graphs, isLoading: isLoadingGraphs, isError: isErrorGraphs } = useGraphs();
  const [defaultGraphId, setDefaultGraphId] = useState<string>()
  const { data: graphCommits, isPending: isPendingCommitGraph,isError: isErrorCommitGraph } = useGraphCommits({ graphId: defaultGraphId })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!node.conversationGraphId && graphs && graphs.length > 0) {
      handleChange("conversationGraphId", graphs[0].id);
      setDefaultGraphId(graphs[0].id);
    } else if (node.conversationGraphId) {
      setDefaultGraphId(node.conversationGraphId);
    }
  }, [graphs, node.conversationGraphId]);
  
  useEffect(() => {
    if (graphCommits && graphCommits?.data?.length > 0) {
      handleChange("conversationCommitId", graphCommits[0].id);
    } else {
      handleChange("conversationCommitId", "");
    }
  }, [defaultGraphId]);

  const validateForm = (): boolean => {
    try {
      conversationFormSchema.parse({
        conversationType: node.conversationType,
        conversationGraphId: node.conversationGraphId,
        conversationCommitId: node.conversationCommitId,
      });
      setValidationErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0].toString()] = err.message;
          }
        });
        setValidationErrors(errors);
      }
      return false;
    }
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    if (isEditMode && node.backendId) {
      editNode(
        {
          graphId: Number(graphId),
          nodeId: node.backendId,
          conversationType: node.conversationType,
          conversationGraphId: node.conversationGraphId,
          conversationCommitId: node.conversationCommitId,
        },
        {
          onSuccess: (updatedNode) => {
            onUpdate(node.id, {
              isDraft: false,
            });
            onClose();
          },
        }
      );
    } else {
      mutate(
        {
          graphId: Number(graphId),
          conversationType: node.conversationType,
          conversationGraphId: node.conversationGraphId,
          conversationCommitId: node.conversationCommitId,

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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="space-y-4" onKeyDown={handleKeyDown}>
      {(isErrorSubmit || isErrorEdit) && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            {isErrorSubmit && 'Failed to create conversation node. Please try again.'}
            {isErrorEdit && 'Failed to update conversation node. Please try again.'}
          </p>
        </div>
      )}
      
      {isErrorGraphs && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load conversation graphs. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <Label>Conversation Type</Label>
        <Select
          value={node.conversationType}
          onValueChange={(v) => handleChange('conversationType', v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PR_CONVERSATION">PR Conversation</SelectItem>
            <SelectItem value="TASK_CONVERSATION">Task Conversation</SelectItem>
          </SelectContent>
        </Select>
        {validationErrors.conversationType && (
          <p className="text-sm text-red-500">{validationErrors.conversationType}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="answerType">Conversation Graph</Label>
        <Select
          value={node.conversationGraphId || ""}
          onValueChange={(v) => handleChange("conversationGraphId", v)}
          disabled={isLoadingGraphs}
        >
          <SelectTrigger>
            <SelectValue placeholder={isLoadingGraphs ? "Loading graphs..." : "Select a graph"} />
          </SelectTrigger>
          <SelectContent>
            {graphs?.map((g: any) => (
              <SelectItem key={g.id} value={g.id}>
                {g.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {validationErrors.conversationGraphId && (
          <p className="text-sm text-red-500">{validationErrors.conversationGraphId}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label>Conversation Commit</Label>
        <Select
          value={node.conversationCommitId}
          onValueChange={(v) => handleChange("conversationCommitId", v)}
          disabled={isPendingCommitGraph || !node.conversationGraphId}
        >
          <SelectTrigger>
            <SelectValue placeholder={isPendingCommitGraph ? "Loading commits..." : "Select a commit"} />
          </SelectTrigger>
          <SelectContent>
            {!isPendingCommitGraph ? (
              <>
                {graphCommits?.data.content.map((c: any) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.label}
                  </SelectItem>
                ))}
              </>
            ) : (
                <>loading...</>
            )}
     
          </SelectContent>
        </Select>
        {validationErrors.conversationCommitId && (
          <p className="text-sm text-red-500">{validationErrors.conversationCommitId}</p>
        )}
        {isErrorCommitGraph && (
          <p className="text-sm text-red-500">Failed to load commits. Please try again.</p>
        )}
      </div>
      <div className="flex gap-2">
        <Button
          onClick={handleSave}
          className="flex-1"
          disabled={isPending || isPendingEdit || isLoadingGraphs}
        >
          {isPending || isPendingEdit ? 'Saving...' : isEditMode ? 'Update' : 'Save'}
        </Button>
        <Button
          onClick={onCancel}
          variant="outline"
          className="flex-1"
          disabled={isPending || isPendingEdit}
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}