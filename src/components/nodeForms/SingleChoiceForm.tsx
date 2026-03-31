import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ConfigPanelProps } from './formProps';
import { useParams } from 'react-router-dom';
import { useCreateSingleChoiceQuestion } from '@/queries/nodes/nodes.mutations';
import { Button } from '../ui/button';
import { useNode } from '@/queries/nodes/nodes.queries';
import { useEditQuestionNode } from '@/queries/nodes/nodes.editMutations';
import { useEffect, useRef } from 'react';

import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
    questionText: z
        .string()
        .min(1, 'Question text is required')
        .min(3, 'Minimum 3 characters required'),
    responseType: z.string().min(1, 'Response type is required'),
});

type FormValues = z.infer<typeof schema>;

export default function SingleChoiceForm({
    isEditMode,
    onCancel,
    node,
    onUpdate,
    onClose,
    handleChange,
}: ConfigPanelProps) {
    const { graphId } = useParams<{ graphId: string }>();

    const { mutate: createNode, isPending: isCreating, isError: isErrorCreate } =
        useCreateSingleChoiceQuestion();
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
        control,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            questionText: node.questionText || '',
            responseType: node.responseType || '',
        },
    });

    // Reset initialization when node changes
    useEffect(() => {
        isInitialized.current = false;
    }, [node.id]);

    // Initialize form with data in edit mode
    useEffect(() => {
        if (isEditMode && data?.question && !isInitialized.current) {
            setValue('questionText', data.question);
            setValue('responseType', data.responseType);
            handleChange('questionText', data.question);
            handleChange('responseType', data.responseType);
            isInitialized.current = true;
        }
    }, [isEditMode, data, setValue, handleChange]);

    const handleCancelClick = () => {
        // Reset form to original values
        if (isEditMode && data) {
            setValue('questionText', data.question);
            setValue('responseType', data.responseType);
            handleChange('questionText', data.question);
            handleChange('responseType', data.responseType);
        } else {
            reset();
        }
        isInitialized.current = false;
        onCancel();
    };

    const onSubmit = (values: FormValues) => {
        if (!graphId) return;
        handleChange('questionText', values.questionText);
        handleChange('responseType', values.responseType);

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
                    responseType: values.responseType,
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

            {/* Response Type */}
            <div className="space-y-2">
                <Label htmlFor="responseType">Response Type</Label>

                <Controller
                    control={control}
                    name="responseType"
                    render={({ field }) => (
                        <Select
                            value={field.value}
                            onValueChange={(value) => {
                                field.onChange(value);
                                handleChange('responseType', value);
                            }}
                        >
                            <SelectTrigger
                                className={
                                    errors.responseType
                                        ? 'border-red-500'
                                        : ''
                                }
                            >
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="TEXT">Text</SelectItem>
                                <SelectItem value="DATE">Date</SelectItem>
                                <SelectItem value="NUMBER">Number</SelectItem>
                                <SelectItem value="FILE">File</SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                />

                {errors.responseType && (
                    <p className="text-sm text-red-500">
                        {errors.responseType.message}
                    </p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="questionText">Question Text</Label>
                <Input
                    id="questionText"
                    {...register('questionText')}
                    placeholder="Enter question ..."
                    className={
                        errors.questionText ? 'border-red-500' : ''
                    }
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