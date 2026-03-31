export interface ConfigPanelProps {
    node: WorkflowNode | null;
    handleChange: (field: string, value: any) => void;
    onUpdate?: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
    onClose?: () => void;
    onCancel?: () => void; 
    isEditMode?:boolean;
}