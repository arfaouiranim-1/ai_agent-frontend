import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { ConfigPanelProps } from './formProps'
import { useCreateNumberAnswer } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';

export default function NumberAnswerForm({ onCancel, onClose, onUpdate, node, handleChange }: ConfigPanelProps) {
  const { mutate, isPending } = useCreateNumberAnswer();
  const { graphId } = useParams<{ graphId: string }>();

  const handleSave = () => {
    mutate(
      {
        graphId: Number(graphId),
        answer: node.answer,
        questionId: node.questionId,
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
  };
  return (
    <div className="space-y-4">

      <div className="space-y-2">
        <Label>Answer (Number)</Label>
        <Input
          type="number"
          value={node.answer ?? ''}
          onChange={(e) =>
            handleChange('answer', Number(e.target.value))
          }
        />
      </div>

      <div className="space-y-2">
        <Label>Question ID</Label>
        <Input
          value={node.questionId ?? ''}
          onChange={(e) => handleChange('questionId', e.target.value)}
        />
      </div>
      <div className="flex gap-2">
        <Button
          onClick={handleSave}
          className="flex-1"
          disabled={isPending}
        >
          {isPending ? 'Saving...' : 'Save'}
        </Button>
        <Button
          onClick={onCancel}
          variant="outline"
          className="flex-1"
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}
