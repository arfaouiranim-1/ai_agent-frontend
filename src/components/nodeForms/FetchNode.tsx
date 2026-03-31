import React from 'react'
import { ConfigPanelProps } from './formProps'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Button } from '../ui/button'
import { Plus, Trash2 } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useCreateFetchNode } from '@/queries/nodes/nodes.mutations'

export default function FetchNodeForm({
  onCancel,
  node,
  handleChange,
  onClose,
  onUpdate
}: ConfigPanelProps) {

  const { mutate, isPending } = useCreateFetchNode();
  const { graphId } = useParams<{ graphId: string }>();
console.log(node)
  const isValidJson = (value?: string) => {
    if (!value) return true;
    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  };
  const payload = {
    fetchServiceUrl: node.fetchServiceUrl,
    headers:
      node.requestBody &&
        isValidJson(node.requestBody)
        ? JSON.parse(node.requestBody)
        : {},
    parameters: node.parameters
  }
  const handleSave = () => {
    mutate(
      {
        graphId: Number(graphId),
        fetchableType: node.fetchableType,
        responseType: node.responseType,
        payload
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

  const updateParameter = (index: number, value: string) => {
    const updated = [...(node.parameters || [])]
    updated[index] = value
    handleChange('parameters', updated)
  }

  const addParameter = () => {
    handleChange('parameters', [...(node.parameters || []), ''])
  }

  const removeParameter = (index: number) => {
    handleChange(
      'parameters',
      node.parameters.filter((_: any, i: number) => i !== index)
    )
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Fetch Service URL</Label>
        <Input
          value={node.fetchServiceUrl}
          onChange={(e) => handleChange('fetchServiceUrl', e.target.value)}
          placeholder="https://api.example.com/"
        />
      </div>
      <div className="space-y-2">
        <Label>Fetchable Type</Label>
        <Select
          value={node.fetchableType}
          onValueChange={(v) => handleChange('fetchableType', v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="FETCH_TASK">Fetch Task</SelectItem>
            <SelectItem value="ITERATOR_USER">Iterator User</SelectItem>
            <SelectItem value="ITERATOR_PR">Iterator Pr</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Response Type</Label>
        <Select
          value={node.responseType}
          onValueChange={(v) => handleChange('responseType', v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="LIST_ITEMS">List Items</SelectItem>
            <SelectItem value="SINGLE_ITEM">Single Item</SelectItem>
            <SelectItem value="PAGINATED_RESPONSE">Paginated Response</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Headers */}
      <div className="space-y-2">
        <Label>Headers (JSON)</Label>
        <Textarea
          value={node.headers}
          onChange={(e) => handleChange('headers', e.target.value)}
          placeholder={`{\n  "Authorization": "Bearer token"\n}`}
        />
      </div>
      <div className="space-y-2">
        <Label>Parameters</Label>

        {node.parameters?.map((param: string, index: number) => (
          <div key={index} className="flex gap-2">
            <Input
              value={param}
              onChange={(e) => updateParameter(index, e.target.value)}
              placeholder="parameterName"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeParameter(index)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={addParameter}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Parameter
        </Button>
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
