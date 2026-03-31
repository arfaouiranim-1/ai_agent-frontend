import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { ConfigPanelProps } from './formProps'
import { useCreateDateAnswer } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';

export default function DateAnswerForm({ onCancel, onClose, onUpdate, node, handleChange }: ConfigPanelProps) {

  const { mutate, isPending } = useCreateDateAnswer();
  const { graphId } = useParams<{ graphId: string }>();
  const handleSave = () => {
    mutate(
      {
        graphId: Number(graphId),
        answerDate: node.answerDate,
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
        <Label>Answer Date</Label>
        <Input
          type="date"
          value={node.answerDate}
          onChange={(e) => handleChange('answerDate', e.target.value)}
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
