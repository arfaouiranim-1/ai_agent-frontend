import React, { useEffect } from 'react'
import { ConfigPanelProps } from './formProps'
import { useParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { useCreateGoogleTaxonomyNode } from '@/queries/nodes/nodes.mutations';

export default function GoogleTaxonomy({onClose, onUpdate, onCancel, node }: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const {mutate,isPending}=useCreateGoogleTaxonomyNode()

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
