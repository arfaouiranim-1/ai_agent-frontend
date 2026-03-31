import React, { useEffect } from 'react'

import { ConfigPanelProps } from './formProps'
import { Input } from '../ui/input'
import { useCreateNotificationNode } from '@/queries/nodes/nodes.mutations'
import { useParams } from 'react-router-dom'
import { Button } from '../ui/button'

export default function Notification({ onCancel, node, onUpdate, onClose, handleChange }: ConfigPanelProps) {
  const { mutate, isPending } = useCreateNotificationNode();
  const { graphId } = useParams<{ graphId: string }>();

const handleSave = () => {
    mutate(
      {
        graphId: Number(graphId),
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
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-xs mt-2">No configuration needed.</p>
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
