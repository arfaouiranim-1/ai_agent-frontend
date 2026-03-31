import { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { ConfigPanelProps } from "./formProps";
import { Button } from "../ui/button";
import {
  useCreateDateAnswer,
  useCreateFileAnswer,
  useCreateNumberAnswer,
  useCreateTextAnswer,
} from "@/queries/nodes/nodes.mutations";
import { useParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNode } from "@/queries/nodes/nodes.queries";

export default function AnswerForm({
  onCancel,
  onClose,
  onUpdate,
  node,
  handleChange,
}: ConfigPanelProps) {
  const { graphId } = useParams<{ graphId: string }>();
  const [file, setFile] = useState<File>()
  const { mutate: createTextAnswer, isPending: isAnswerTextPending } =
    useCreateTextAnswer();
  const { mutate: createDateAnswer, isPending: isAnswerDatePending } =
    useCreateDateAnswer();
  const { mutate: createFileAnswer, isPending: isAnswerFilePending } =
    useCreateFileAnswer();
  const { mutate: createAnswerNumber, isPending: isAnswerNumberPending } =
    useCreateNumberAnswer();

  const isPending =
    isAnswerTextPending ||
    isAnswerDatePending ||
    isAnswerFilePending ||
    isAnswerNumberPending;

  useEffect(() => {
    if (!node.answerType) {
      handleChange("answerType", "text");
    }
  }, [node.answerType, handleChange]);

  const onSuccessConfig = {
    onSuccess: (createdNode: any) => {
      onUpdate(node.id, {
        isDraft: false,
        backendId: createdNode.id,
      });
      onClose();
    },
  };

  const handleSave = () => {
    if (!graphId) return;

    const common = {
      graphId: Number(graphId),
      questionId: node.questionId,
    };

    if (node.answerType === "text") {
      createTextAnswer(
        {
          ...common,
          answer: node.answer,
        },
        onSuccessConfig
      );
    }

    if (node.answerType === "number") {
      createAnswerNumber(
        {
          ...common,
          answer: node.answer,
        },
        onSuccessConfig
      );
    }

    if (node.answerType === "date") {
      createDateAnswer(
        {
          ...common,
          answerDate: node.answer,
        },
        onSuccessConfig
      );
    }

    if (node.answerType === "file") {
      createFileAnswer(
        {
          ...common,
          file: node.answer,
        },
        onSuccessConfig
      );
    }
  };


  return (
    <div className="space-y-4">
      {/* Answer type selector */}
      <div className="space-y-2">
        <Label htmlFor="answerType">Answer Type</Label>
        <Select
          value={node.answerType || "text"}
          onValueChange={(v) => handleChange("answerType", v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="text">Text</SelectItem>
            <SelectItem value="number">Number</SelectItem>
            <SelectItem value="file">File</SelectItem>
            <SelectItem value="date">Date</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dynamic answer input */}
      <div className="space-y-2">

        {node.answerType === "text" && (
          <div className="space-y-2">
            <Label>Answer Text</Label>
            <Textarea
              value={node.answer}
              onChange={(e) => handleChange('answer', e.target.value)}
              placeholder="User answer"
            />
          </div>
        )}

        {node.answerType === "number" && (
          <div className="space-y-2">
            <Label>Answer Number</Label>
            <Input
              type="number"
              value={node.answer ?? ''}
              onChange={(e) =>
                handleChange('answer', Number(e.target.value))
              }
            />
          </div>
        )}

        {node.answerType === "date" && (
          <div className="space-y-2">
            <Label>Answer Date</Label>
            <Input
              type="date"
              value={node.answerDate}
              onChange={(e) => handleChange('answerDate', e.target.value)}
            />
          </div>
        )}

        {node.answerType === "file" && (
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
        )}
      </div>
      <div className="space-y-2">
        <Label>Question ID</Label>
        <Input
          value={node.questionId ?? ""}
          onChange={(e) => handleChange("questionId", e.target.value)}
          placeholder="Related question ID"
        />
      </div>
      <div className="flex gap-2">
        <Button
          onClick={handleSave}
          className="flex-1"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save"}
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
  );
}
