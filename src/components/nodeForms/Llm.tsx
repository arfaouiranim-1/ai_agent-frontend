import { Textarea } from '../ui/textarea';
import { ConfigPanelProps } from './formProps';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { useCreateLLMNode } from '@/queries/nodes/nodes.mutations';
//import { useEditLLMNode } from '@/queries/nodes/nodes.editMutations';
import { useParams } from 'react-router-dom';
import { useNode } from '@/queries/nodes/nodes.queries';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';

const schema = z.object({
  prompt: z
    .string()
    .min(1, 'Prompt is required')
    .min(5, 'Prompt must be at least 5 characters'),
});

type FormValues = z.infer<typeof schema>;

export default function Llm({isEditMode, onCancel, node, onUpdate, onClose, handleChange }: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } = useCreateLLMNode();
 // const { mutate: editNode, isPending: isEditing, isError: isErrorEdit } = useEditLLMNode();
  const { data, isError: isErrorFetch } = useNode({
    graphId: Number(graphId),
    type: 'llm',
    id: node?.id,
  });
  const isPending = isCreating ;
  const isInitialized = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      prompt: node.prompt || '',
    },
  });

  useEffect(() => {
    isInitialized.current = false;
  }, [node.id]);


  useEffect(() => {
    if (isEditMode && data?.prompt && !isInitialized.current) {
      setValue('prompt', data.prompt);
      handleChange('prompt', data.prompt);
      isInitialized.current = true;
    }
  }, [isEditMode, data, setValue, handleChange]);

  const handleCancelClick = () => {
  
    if (isEditMode && data) {
      setValue('prompt', data.prompt);
      handleChange('prompt', data.prompt);
    } else {
      reset();
    }
    isInitialized.current = false;
    onCancel();
  };

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    handleChange('prompt', values.prompt);

    if (isEditMode && node.backendId) {
      console.log('llm node edited')
      // editNode(
      //   {
      //     graphId: Number(graphId),
      //     nodeId: node.backendId,
      //     prompt: values.prompt,
      //   },
      //   {
      //     onSuccess: (updatedNode) => {
      //       onUpdate(node.id, {
      //         isDraft: false,
      //       });
      //       onClose();
      //     },
      //   }
      //);
    } else {
      createNode(
        {
          graphId: Number(graphId),
          prompt: values.prompt,
        },
        {
          onSuccess: (createdNode) => {
            onUpdate(node.id, {
              isDraft: false,
              backendId: createdNode.id,
            });
            onClose();
          },
        }
      );
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      {(isErrorCreate) && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            {isErrorCreate && 'Failed to create LLM node. Please try again.'}
            {/* {isErrorEdit && 'Failed to update LLM node. Please try again.'} */}
          </p>
        </div>
      )}

      {isErrorFetch && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load LLM node data. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="prompt">LLM Prompt</Label>
        <Textarea
          id="prompt"
          {...register('prompt')}
          placeholder="Enter the LLM prompt..."
          rows={5}
          className={errors.prompt ? 'border-red-500' : ''}
        />
        {errors.prompt && (
          <p className="text-sm text-red-500">{errors.prompt.message}</p>
        )}
      </div>

      <div className="flex gap-2">
        <Button 
          type="submit" 
          className="flex-1" 
          disabled={isPending}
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
  );
}