import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ConfigPanelProps } from './formProps';
import { Label } from '../ui/label';
import { useCreateIteratorNode } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNode } from '@/queries/nodes/nodes.queries';
import { useEffect, useRef } from 'react';

const schema = z.object({
  iteratorType: z.enum(['ITERATOR_TASK', 'ITERATOR_USER', 'ITERATOR_PR'], {
    required_error: 'Please select an iterator type',
  }),
});

type FormValues = z.infer<typeof schema>;

export default function IteratorNodeForm({ isEditMode, onCancel, node, onUpdate, onClose, handleChange }: ConfigPanelProps) {
  const { mutate, isPending, isError: isErrorCreate } = useCreateIteratorNode();
  const { graphId } = useParams<{ graphId: string }>();
  const { data, isError: isErrorFetch } = useNode({
    type: "iterator",
    graphId: Number(graphId),
    id: node?.id
  });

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
      iteratorType: node.iteratorType || undefined,
    },
  });

  // Reset initialization when node changes
  useEffect(() => {
    isInitialized.current = false;
  }, [node.id]);

  // Initialize form with data in edit mode
  useEffect(() => {
    if (data && isEditMode && !isInitialized.current && data.iteratorType) {
      setValue('iteratorType', data.iteratorType);
      handleChange('iteratorType', data.iteratorType);
      isInitialized.current = true;
    }
  }, [data, isEditMode, setValue, handleChange]);

  const handleCancelClick = () => {
    // Reset form to original values
    if (isEditMode && data) {
      setValue('iteratorType', data.iteratorType);
      handleChange('iteratorType', data.iteratorType);
    } else {
      reset();
    }
    isInitialized.current = false;
    onCancel();
  };

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    handleChange('iteratorType', values.iteratorType);
    
    if (isEditMode) {
      console.log("node edited")
      onClose()
    } else {
      mutate(
        {
          graphId: Number(graphId),
          iteratorType: values.iteratorType,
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
            Failed to create iterator node. Please try again.
          </p>
        </div>
      )}

      {isErrorFetch && (
        <div className="p-3 rounded-md bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            Failed to load iterator node data. Please refresh the page.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="iteratorType">Iterator Type</Label>
        <Controller
          control={control}
          name="iteratorType"
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                handleChange('iteratorType', value);
              }}
            >
              <SelectTrigger className={errors.iteratorType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select iterator type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ITERATOR_TASK">Iterator Task</SelectItem>
                <SelectItem value="ITERATOR_USER">Iterator User</SelectItem>
                <SelectItem value="ITERATOR_PR">Iterator Pr</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors.iteratorType && (
          <p className="text-sm text-red-500">{errors.iteratorType.message}</p>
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