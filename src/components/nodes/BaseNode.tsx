import React, { ReactElement } from "react";
import { Handle, Position } from "@xyflow/react";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useDeleteNode } from "@/queries/nodes/node.delete";
import { useParams } from "react-router-dom";

export type BaseNodeProps = {
    id:string;
    title:string;
    icon: any;
    accentColor:string;
    selected:boolean;
    showSourceHandle :boolean;
    showTargetHandle :boolean;
    children?:ReactElement;
    data:any;
}

const BaseNode: React.FC<BaseNodeProps> = ({
    id,
    title,
    icon: Icon,
    accentColor,
    selected,
    showSourceHandle = true,
    showTargetHandle = true,
    children,
    data,
}) => {

    const { graphId } = useParams()
    const deleteNodeMutation = useDeleteNode();
    const handleDelete = () => {
        if (graphId) {
            deleteNodeMutation.mutate({
                graphId: Number(graphId),
                nodeId: data.id,
            });
        }
    };
    return (
        <div
            className={cn(
                "relative min-w-[180px] rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-200",
                "hover:shadow-md",
                selected && ""
            )}
            style={{ borderLeftWidth: 4, borderLeftColor: accentColor }}
        >
            {showTargetHandle && (
                <Handle
                    type="target"
                    position={Position.Top}
                    className="!w-3 !h-3 !border-2 !border-muted-foreground !bg-background"
                />
            )}

            <div className="flex items-center gap-2 px-3 py-2.5">
                <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: accentColor + "20", color: accentColor }}
                >
                    <Icon size={16} />
                </div>

                <span className="flex-1 truncate text-sm font-medium">{title}</span>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="shrink-0 rounded p-0.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                            <MoreVertical size={14} />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-36">
                        <DropdownMenuItem onClick={() => {

                            if (data.onNodeEdit) {
                                data.onNodeEdit(id, data);
                            }
                        }}>
                            <Pencil size={14} className="mr-2" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => handleDelete()}
                            className="text-destructive focus:text-destructive"
                        >
                            <Trash2 size={14} className="mr-2" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {children && <div className="px-3 pb-2.5">{children}</div>}

            {
                showSourceHandle && (
                    <Handle
                        type="source"
                        position={Position.Bottom}
                        className="!w-3 !h-3 !border-2 !border-muted-foreground !bg-background"
                    />
                )
            }
        </div >
    );
};

export default BaseNode;
