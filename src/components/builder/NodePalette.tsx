import React, { useState } from "react";
import {
  Play, Square, HelpCircle, CircleDot, CheckSquare, MessageSquare,
  Bell, GitBranch, FileText, Brain, Repeat, Tags, Download,
  ArrowDownCircle, MessagesSquare, Type, File, Hash, Calendar,
  ChevronLeft, ChevronRight, GripVertical,
  Plus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface NodeEntry {
  type: string;
  label: string;
  icon: React.ElementType;
  color: string;
}

const categories: { label: string; items: NodeEntry[] }[] = [
  {
    label: "Flow Control",
    items: [
      // { type: "start", label: "Start", icon: Play, color: "#22c55e" },
      // { type: "end", label: "End", icon: Square, color: "#ef4444" },
      { type: "subGraph", label: "Sub Graph", icon: GitBranch, color: "#a855f7" },
      { type: "iterator", label: "Iterator", icon: Repeat, color: "#14b8a6" },
      { type: "downStream", label: "Downstream", icon: ArrowDownCircle, color: "#6366f1" },
    ],
  },
  {
    label: "Questions",
    items: [
      { type: "yesOrNoQuestion", label: "Yes / No", icon: HelpCircle, color: "#3b82f6" },
      { type: "singleChoicesQuestion", label: "Single Choice", icon: CircleDot, color: "#3b82f6" },
      { type: "multipleChoicesQuestion", label: "Multiple Choices", icon: CheckSquare, color: "#3b82f6" },
      { type: "freeFormQuestion", label: "Free Form", icon: MessageSquare, color: "#3b82f6" },
    ],
  },
  {
    label: "Answers",
    items: [
      { type: "answer", label: "Answer", icon: Type, color: "#10b981" },
    ],
  },
  {
    label: "AI & Data",
    items: [
      { type: "llm", label: "LLM", icon: Brain, color: "#8b5cf6" },
      { type: "fetch", label: "Fetch", icon: Download, color: "#f97316" },
      { type: "googleTaxonomy", label: "Google Taxonomy", icon: Tags, color: "#22c55e" },
    ],
  },
  {
    label: "Other",
    items: [
      { type: "notification", label: "Notification", icon: Bell, color: "#f59e0b" },
      { type: "statement", label: "Statement", icon: FileText, color: "#6b7280" },
      { type: "conversation", label: "Conversation", icon: MessagesSquare, color: "#ec4899" },
    ],
  },
];

const NodePalette: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  const onDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.setData("application/reactflow", nodeType);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <>
     {collapsed && (
       <div className='absolute pt-2  left-4 z-50 flex gap-2'>
        <Button
          size="icon"
          variant="secondary"
          onClick={() => setCollapsed(!collapsed)}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
     )

     }
      <div
        className={cn(
          "relative h-full border-r bg-card transition-all duration-200 flex flex-col",
          collapsed ? "w-0" : "w-60"
        )}
      >
        <div className="flex items-center justify-between px-3 py-3 border-b">
          {!collapsed && (
            <span className="text-sm font-semibold text-foreground">Nodes</span>
          )}
          <Button
            onClick={() => setCollapsed(true)}
            variant="ghost" >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!collapsed && (
          <div className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
            {categories.map((cat) => (
              <div key={cat.label}>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-1 mb-1.5">
                  {cat.label}
                </p>
                <div className="space-y-1">
                  {cat.items.map((item) => (
                    <div
                      key={item.type}
                      draggable
                      onDragStart={(e) => onDragStart(e, item.type)}
                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 cursor-grab active:cursor-grabbing hover:bg-accent/60 transition-colors text-sm select-none"
                    >
                      <GripVertical size={12} className="text-muted-foreground/50 shrink-0" />
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                        style={{ backgroundColor: item.color + "20", color: item.color }}
                      >
                        <item.icon size={14} />
                      </div>
                      <span className="truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default NodePalette;
