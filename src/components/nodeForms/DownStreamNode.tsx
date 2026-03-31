import { useEffect, useRef } from 'react';
import { ConfigPanelProps } from './formProps';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { useCreateDownStreamNode } from '@/queries/nodes/nodes.mutations';
import { useEditDownStreamNode } from '@/queries/nodes/nodes.editMutations';
import { useParams } from 'react-router-dom';
import { useNode } from '@/queries/nodes/nodes.queries';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  downStreamType: z.enum(
    ['OPEN_PR', 'SUMMARY_PR', 'DECLINE_PR', 'REMINDER_PR'],
    {
      required_error: 'Please select a downstream type',
    }
  ),
});

type FormValues = z.infer<typeof schema>;

export default function DownStreamNode({
  isEditMode,
  onCancel,
  node,
  onUpdate,
  onClose,
  handleChange,
}: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();

  const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } =
    useCreateDownStreamNode();
  const { mutate: editNode, isPending: isEditing, isError: isErrorEdit } =
    useEditDownStreamNode();

  const { data, isError: isErrorFetch } = useNode({
    graphId: Number(graphId),
    type: 'downstreamById',
    id: node.id,
  });
console.log(data)
  const isPending = isCreating || isEditing;
  const isInitialized = useRef(false);

  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      downStreamType: node.downStreamType || undefined,
    },
  });

 
  useEffect(() => {
    if (isEditMode && data?.downStreamType && !isInitialized.current) {
      setValue('downStreamType', data.downStreamType);
      handleChange('downStreamType', data.downStreamType);
      isInitialized.current = true;
    }
  }, [isEditMode, data, setValue, handleChange]);

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;
    handleChange('downStreamType', values.downStreamType);

    if (isEditMode) {
      editNode(
        {
          graphId: Number(graphId),
          nodeId: node.id,
          downStreamType: values.downStreamType,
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
          downStreamType: values.downStreamType,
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
      {(isErrorCreate || isErrorEdit) && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">
            {isErrorCreate && 'Failed to create downstream node. Please try again.'}
            {isErrorEdit && 'Failed to update downstream node. Please try again.'}
          </p>
        </div>
      )}

      {isErrorFetch && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load node data. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label>Down Stream Type</Label>

        <Controller
          control={control}
          name="downStreamType"
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger className={errors.downStreamType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select downstream type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN_PR">Open Pr</SelectItem>
                <SelectItem value="SUMMARY_PR">Summary Pr</SelectItem>
                <SelectItem value="DECLINE_PR">Decline Pr</SelectItem>
                <SelectItem value="REMINDER_PR">Reminder Pr</SelectItem>
              </SelectContent>
            </Select>
          )}
        />

        {errors.downStreamType && (
          <p className="text-sm text-red-500">
            {errors.downStreamType.message}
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