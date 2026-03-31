import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { ConfigPanelProps } from './formProps'
import { useCreateFileAnswer } from '@/queries/nodes/nodes.mutations';
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useState } from 'react';

export default function FileAnswerForm({ node, handleChange ,onCancel,onClose,onUpdate}: ConfigPanelProps) {
  const { mutate, isPending } = useCreateFileAnswer();
  const { graphId } = useParams<{ graphId: string }>();
  const [file, setFile] = useState<File>()

  const handleSave = () => {
    mutate(
      {
        graphId: Number(graphId),
        file: file,
        questionId: node.questionId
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
        <Label>File Path / URL</Label>
        <Input
          type='file'
          value={node.file}
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              setFile(file);
            }
          }}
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
