import YesOrNoQuestionForm from '../nodeForms/YesOrNoQuestionForm';
import SingleChoiceForm from '../nodeForms/SingleChoiceForm';
import FreeFormQuestion from '../nodeForms/FreeFormQuestion';
import Notification from '../nodeForms/Notification';
import Statement from '../nodeForms/Statement';
import Llm from '../nodeForms/Llm';
import IteratorNodeForm from '../nodeForms/IteratorNodeForm';
import GoogleTaxonomy from '../nodeForms/GoogleTaxonomy';
import FetchNode from '../nodeForms/FetchNode';
import DownStreamNode from '../nodeForms/DownStreamNode';
import ConversationForm from '../nodeForms/Conversation';
import SubGraph from '../nodeForms/SubGraph';
import MultipleChoicesQuestion from '../nodeForms/MultipleChoicesQuestion';
import AnswerForm from '../nodeForms/Answer';
import { WorkflowNode } from '@/types/workflow';

interface ConfigPanelProps {
  node: WorkflowNode  | null;
  onUpdate: (nodeId: string, data: Partial<any>) => void;
  onClose: () => void;
  nodeType: string;
  onCancel: () => void;
  isEditMode?: boolean;
}

const ConfigPanel = ({ isEditMode=false ,node, onUpdate, onClose, nodeType, onCancel }: ConfigPanelProps) => {
  if (!nodeType) {
    return (
      <div className="w-80 border-l border-border p-4 flex items-center justify-center">
        <p className="text-muted-foreground text-sm text-center">
          Select a node to configure it
        </p>
      </div>
    );
  }

  const data = node.data;
  const handleChange = (field: string, value: any) => {
    onUpdate(node.id, { [field]: value });
  };

  const renderConfig = () => {
    switch (nodeType) {
      case 'yesOrNoQuestion':
        return (
          <YesOrNoQuestionForm
            node={data}
            onUpdate={onUpdate}
            onClose={onClose}
            handleChange={handleChange}
            onCancel={onCancel}
            isEditMode={isEditMode}
          />
        );

      case 'singleChoicesQuestion':
        return (
          <SingleChoiceForm
            node={data}
            onUpdate={onUpdate}
            onClose={onClose}
            handleChange={handleChange}
            onCancel={onCancel}
            isEditMode={isEditMode}
          />
        );

      case 'multipleChoicesQuestion':
        return (
          <MultipleChoicesQuestion
            node={data}
            onUpdate={onUpdate}
            onClose={onClose}
            handleChange={handleChange}
            onCancel={onCancel}
            isEditMode={isEditMode}
          />
        );

      case 'freeFormQuestion':
        return (

          <FreeFormQuestion
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose}
            isEditMode={isEditMode} />
        );

      case 'notification':
        return (
          <Notification
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose}
            isEditMode={isEditMode} />
        );
      case 'subGraph':
        return (
          <SubGraph
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode}/>
        );

      case 'statement':
        return (
          <Statement
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode}/>
        );

      case 'llm':
        return (
          <Llm
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode}/>
        );

      case 'googleTaxonomy':
        return (
          <GoogleTaxonomy
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode}/>
        );

      case 'fetch':
        return (
          <FetchNode
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose}
            isEditMode={isEditMode}
          />
        );


      case 'downStream':
        return (
          <DownStreamNode
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose}
            isEditMode={isEditMode}
          />
        );
      case 'conversation':
        return (
          <ConversationForm
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose}
            isEditMode={isEditMode}
          />
        );

      case 'iterator':
        return (
          <IteratorNodeForm
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode}/>
        );
      case 'answer':
        return (
          <AnswerForm
            node={data}
            handleChange={handleChange}
            onCancel={onCancel}
            onUpdate={onUpdate}
            onClose={onClose} 
            isEditMode={isEditMode} />
        );    

      default:
        return (
          <p className="text-sm text-muted-foreground">
            No configuration available for this node.
          </p>
        );
    }
  };

  const nodeTypeLabels: Record<string, string> = {
    start: 'Start Node',
    end: 'End Node',
    yesOrNoQuestion: 'Yes / No Question',
    singleChoicesQuestion: 'Single Choice Question',
    multipleChoicesQuestion: 'Multiple Choices Question',
    freeFormQuestion: 'Free Form Question',
    notification: 'Notification',
    subGraph: 'Sub Graph',
    statement: 'Statement',
    llm: 'LLM Node',
    iteratorNode: 'Iterator Node',
    googleTaxonomy: 'Google Taxonomy',
    fetchNode: 'Fetch Node',
    downStream: 'Downstream Node',
    conversation: 'Conversation Node',
    Answer: 'Text Answer',
    // fileAnswer: 'File Answer',
    // numberAnswer: 'Number Answer',
    // dateAnswer: 'Date Answer',
  };


  return (
    <div className=" bg-sidebar justify-center flex flex-col overflow-auto ">
      <div className="p-4 border-b border-border flex items-center justify-between  overflow-auto">
        <div>
          <h3 className="font-semibold text-sm">{nodeTypeLabels[data.type]}</h3>
          <p className="text-xs text-muted-foreground">Configure node settings</p>
        </div>

      </div>

      <div className="flex-1 p-4 overflow-auto">
        {renderConfig()}
      </div>
    </div>
  );
};

export default ConfigPanel;
