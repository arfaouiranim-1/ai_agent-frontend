import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ConfigPanelProps } from './formProps';
import { Button } from '../ui/button';
import { useCreateYesOrNoQuestion } from '@/queries/nodes/nodes.mutations';
import { useEditQuestionNode } from '@/queries/nodes/nodes.editMutations';
import { useParams } from 'react-router-dom';
import { useNode } from '@/queries/nodes/nodes.queries';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  questionText: z
    .string()
    .min(1, 'Question text is required')
    .min(3, 'Minimum 3 characters required'),
});

type FormValues = z.infer<typeof schema>;

export default function YesOrNoQuestionForm({
  isEditMode,
  onCancel,
  node,
  onUpdate,
  onClose,
  handleChange,
}: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } =
    useCreateYesOrNoQuestion();
  const { mutate: editNode, isPending: isEditing, isError: isErrorEdit } =
    useEditQuestionNode();
  const { data, isError: isErrorFetch } = useNode({
    graphId: Number(graphId),
    type: 'question',
    id: node.id,
  });

  const isPending = isCreating || isEditing;
  const isInitialized = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      questionText: node.questionText || '',
    },
  });

  useEffect(() => {
    if (isEditMode && data?.question && !isInitialized.current) {
      setValue('questionText', data.question);
      handleChange('questionText', data.question);
      isInitialized.current = true;
    }
  }, [isEditMode, data, setValue, handleChange]);

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    handleChange('questionText', values.questionText);

    if (isEditMode) {
      editNode(
        {
          graphId: Number(graphId),
          questionId: node.id,
          question: values.questionText,
        },
        {
          onSuccess: (updatedNode) => {
            onUpdate(node.id, {
              backendId: updatedNode.id,
              isDraft: false,
            });
            onClose();
          },
        }
      );
    } else {
      createNode(
        {
          graphId: Number(graphId),
          questionText: values.questionText,
        },
        {
          onSuccess: (createdNode) => {
            onUpdate(node.id, {
              backendId: createdNode.id,
              isDraft: false,
            });
            onClose();
          },
        }
      );
    }
  };

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      {(isErrorCreate || isErrorEdit) && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            {isErrorCreate && 'Failed to create question. Please try again.'}
            {isErrorEdit && 'Failed to update question. Please try again.'}
          </p>
        </div>
      )}

      {isErrorFetch && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load question data. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="questionText">Question Text</Label>
        <Textarea
          id="questionText"
          {...register('questionText')}
          placeholder="Enter the question the Agent will send..."
          rows={4}
          className={errors.questionText ? 'border-red-500' : ''}
        />
        {errors.questionText && (
          <p className="text-sm text-red-500">
            {errors.questionText.message}
          </p>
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
          onClick={onCancel}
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