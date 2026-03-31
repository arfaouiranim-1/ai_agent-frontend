import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ConfigPanelProps } from './formProps';
export default function End({ node, onUpdate, onClose,handleChange }: ConfigPanelProps) {

  return (
     <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="endMessage">End Message (optional)</Label>
              <Textarea
                id="endMessage"
                value={node.endMessage || ''}
                onChange={(e) => handleChange('endMessage', e.target.value)}
                placeholder="e.g., Thanks for chatting!"
                rows={3}
              />
              <p className="text-xs text-muted-foreground">
                This message shows when the conversation ends
              </p>
            </div>
          </div>
  )
}
