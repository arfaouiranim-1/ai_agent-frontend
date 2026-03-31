import { useEffect, useRef } from 'react';
import { ConfigPanelProps } from './formProps';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Switch } from '../ui/switch';
import { useCreateFreeFormQuestionNode } from '@/queries/nodes/nodes.mutations';
import { useEditFreeFormQuestion } from '@/queries/nodes/nodes.editMutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useNode } from '@/queries/nodes/nodes.queries';

import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z
  .object({
    questionText: z
      .string()
      .min(1, 'Question is required')
      .min(3, 'Minimum 3 characters'),

    sendResponseToExtranelService: z.boolean(),

    sendTo: z.string().optional(),
    sendType: z.enum(['SEND_AS_PARAMETER', 'SEND_AS_BODY']).optional(),
    responseParameterName: z.string().optional(),
    RequestBody: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.sendResponseToExtranelService) {
      if (!data.sendTo) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['sendTo'],
          message: 'Service URL is required',
        });
      } else {
        try {
          new URL(data.sendTo);
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['sendTo'],
            message: 'Invalid URL',
          });
        }
      }

      if (data.sendType === 'SEND_AS_PARAMETER') {
        if (!data.responseParameterName) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['responseParameterName'],
            message: 'Parameter name is required',
          });
        }
      }

      if (data.RequestBody) {
        try {
          JSON.parse(data.RequestBody);
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['RequestBody'],
            message: 'Request body must be valid JSON',
          });
        }
      }

      const body = data.RequestBody?.trim();

    if (!body) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['RequestBody'],
        message: 'Headers are required',
      });
    } else {
      try {
        JSON.parse(body);
      } catch {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['RequestBody'],
          message: 'Headers must be valid JSON',
        });
      }
    }
    }
  });

type FormValues = z.infer<typeof schema>;

export default function FreeFormQuestion({
  isEditMode,
  onCancel,
  node,
  onUpdate,
  onClose,
  handleChange,
}: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();

  const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } =
    useCreateFreeFormQuestionNode();
  const { mutate: editNode, isPending: isEditing, isError: isErrorEdit } =
    useEditFreeFormQuestion();

  const { data, isError: isErrorFetch } = useNode({
    graphId: Number(graphId),
    type: 'freeFormQuestionById',
    questionId: node?.id,
  });

  const isPending = isCreating || isEditing;
  const isInitialized = useRef(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      questionText: node.questionText || '',
      sendResponseToExtranelService:
        node.sendResponseToExtranelService || false,
      sendTo: node.sendTo || '',
      sendType: node.sendType || 'SEND_AS_PARAMETER',
      responseParameterName: node.responseParameterName || '',
      RequestBody: node.RequestBody || '',
    },
  });
  const sendResponse = watch('sendResponseToExtranelService');
  const sendType = watch('sendType');

  useEffect(() => {
    if (isEditMode && data && !isInitialized.current) {
      setValue('questionText', data.question);
      setValue(
        'sendResponseToExtranelService',
        data.sendResponse
      );
      setValue('sendTo', data.sendTo || '');
      setValue('sendType', data.sendType || 'SEND_AS_PARAMETER');
      setValue(
        'responseParameterName',
        data.responseParameterName || ''
      );
      setValue(
        'RequestBody',
        JSON.stringify(data?.headers, null, 2)
      );

      isInitialized.current = true;
    }
  }, [isEditMode, data, setValue]);

  const onSubmit = (values: FormValues) => {
    if (!graphId) return;

    const serviceDetails = {
      sendTo: values.sendTo,
      sendType: values.sendType,
      responseParameterName: values.responseParameterName,
      headers: values.RequestBody
        ? JSON.parse(values.RequestBody)
        : {},
    };

    if (isEditMode) {
      editNode(
        {
          graphId: Number(graphId),
          questionId: node.id,
          questionText: values.questionText,
          sendResponse: values.sendResponseToExtranelService,
          serviceDetails: values.sendResponseToExtranelService
            ? serviceDetails
            : {},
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
          sendResponse: values.sendResponseToExtranelService,
          serviceDetails: values.sendResponseToExtranelService
            ? serviceDetails
            : {},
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

      {/* Question */}
      <div className="space-y-2">
        <Label>Question Text</Label>
        <Textarea
          {...register('questionText')}
          placeholder="Enter your question"
          className={errors.questionText ? 'border-red-500' : ''}
        />
        {errors.questionText && (
          <p className="text-sm text-red-500">
            {errors.questionText.message}
          </p>
        )}
      </div>

      {/* Switch */}
      <div className="flex items-center justify-between">
        <Label>Send response to external service</Label>
        <Controller
          control={control}
          name="sendResponseToExtranelService"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>

      {sendResponse && (
        <div className="space-y-4 border rounded-lg p-4 bg-muted/40">
          <div className="space-y-2">
            <Label>Target Service URL</Label>
            <Input
              {...register('sendTo')}
              placeholder="https://api.example.com"
              className={errors.sendTo ? 'border-red-500' : ''}
            />
            {errors.sendTo && (
              <p className="text-sm text-red-500">
                {errors.sendTo.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Send Type</Label>
            <Controller
              control={control}
              name="sendType"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SEND_AS_PARAMETER">
                      Send as Query Parameter
                    </SelectItem>
                    <SelectItem value="SEND_AS_BODY">
                      Send as Request Body
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {sendType === 'SEND_AS_PARAMETER' && (
            <div className="space-y-2">
              <Label>Response Parameter Name</Label>
              <Input
                {...register('responseParameterName')}
                placeholder="parameter name"
                className={
                  errors.responseParameterName
                    ? 'border-red-500'
                    : ''
                }
              />
              {errors.responseParameterName && (
                <p className="text-sm text-red-500">
                  {errors.responseParameterName.message}
                </p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label>Headers (JSON)</Label>
            <Textarea
              {...register('RequestBody')}
              placeholder={`{\n  "Authorization": "Bearer token"\n}`}
              className={
                errors.RequestBody ? 'border-red-500' : ''
              }
            />
            {errors.RequestBody && (
              <p className="text-sm text-red-500">
                {errors.RequestBody.message}
              </p>
            )}
          </div>
        </div>
      )}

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