import { Textarea } from '../ui/textarea'
import { ConfigPanelProps } from './formProps'
import { Label } from '../ui/label'
import { Button } from '../ui/button'
import { useCreateStatementNode } from '@/queries/nodes/nodes.mutations'
//import { useEditStatementNode } from '@/queries/nodes/nodes.editMutations'
import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNode } from '@/queries/nodes/nodes.queries'
import { useEffect, useRef } from 'react'

const schema = z.object({
  statement: z
    .string()
    .min(1, 'Statement text is required')
    .min(3, 'Minimum 3 characters required'),
});

type FormValues = z.infer<typeof schema>;

export default function Statement({ isEditMode, onCancel, node, onUpdate, onClose, handleChange }: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } = useCreateStatementNode();
  //const { mutate: editNode, isPending: isEditing, isError: isErrorEdit } = useEditStatementNode();
  const { data, isError: isErrorFetch } = useNode({
    type: 'statements',
    graphId: Number(graphId),
    id: node?.id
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
      statement: node.statement || '',
    },
  });

  useEffect(() => {
    isInitialized.current = false;
  }, [node.id]);

  useEffect(() => {
    if (isEditMode && data?.statement && !isInitialized.current) {
      setValue('statement', data.statement);
      handleChange('statement', data.statement);
      isInitialized.current = true;
    }
  }, [isEditMode, data, setValue, handleChange]);

  const handleCancelClick = () => {
    // Reset form to original values
    if (isEditMode && data) {
      setValue('statement', data.statement);
      handleChange('statement', data.statement);
    } else {
      reset();
    }
    isInitialized.current = false;
    onCancel();
  };

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    handleChange('statement', values.statement);

    if (isEditMode && node.backendId) {
      console.log("statement edited")
      // editNode(
      //   {
      //     graphId: Number(graphId),
      //     nodeId: node.backendId,
      //     statement: values.statement,
      //   },
      //   {
      //     onSuccess: (updatedNode) => {
      //       onUpdate(node.id, {
      //         isDraft: false,
      //       });
      //       onClose();
      //     },
      //   }
      // );
    } else {
      createNode(
        {
          graphId: Number(graphId),
          statement: values.statement,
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
      {(isErrorCreate ) && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            {isErrorCreate && 'Failed to create statement node. Please try again.'}
            {/* {isErrorEdit && 'Failed to update statement node. Please try again.'} */}
          </p>
        </div>
      )}

      {isErrorFetch && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load statement data. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="statement">Statement text</Label>
        <Textarea
          id="statement"
          {...register('statement')}
          placeholder="Statement text"
          rows={4}
          className={errors.statement ? 'border-red-500' : ''}
        />
        {errors.statement && (
          <p className="text-sm text-red-500">
            {errors.statement.message}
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