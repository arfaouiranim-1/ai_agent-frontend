import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Bot } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { WorkflowCard } from '@/components/workflows/WorkflowCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useGraph, useGraphs } from '@/queries/graphs/graphs.queries';
import { useCreateGraph, useDeleteGraph, useDuplicateGraph, useUpdateGraph } from '@/queries/graphs/graphs.mutations';
import { AuthorizedPaths } from '@/navigation/paths';

export default function WorkflowsPage() {
  const navigate = useNavigate();
  const [selectedGraphId, setSelectedGraphId] = useState<string | null>(null);
  const { data: graphs, isLoading: isLoadingGraphs, isError: isErrorGraphs } = useGraphs();
  const { mutate: createGraph } = useCreateGraph();
  const { mutate: duplicateGraph, isPending } = useDuplicateGraph();
  const { data: graphData, isLoading: isLoadingGraph, isError: isErrorGraph } = useGraph(selectedGraphId);
  const { mutate: updateGraph, isSuccess: isSuccessUpdate } = useUpdateGraph(selectedGraphId);
  const { mutate: deleteGraph } = useDeleteGraph();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [newGraphName, setNewGraphName] = useState('');
  const [newGraphDescription, setNewGraphDescription] = useState('');
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const handleOpenGraph = (id: string) => {
    navigate(AuthorizedPaths.graphBuilderPage.replace(":graphId", id));
  }
  const filteredGraphs = graphs?.filter(
    (w) =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleOpenEdit = (id: string) => {
    setSelectedGraphId(id);
    setIsEditOpen(true);
  }
  const handleCreate = () => {
    if (newGraphName.trim()) {
      createGraph({ name: newGraphName, description: newGraphDescription });
      setIsCreateOpen(false);
      setNewGraphName('');
      setNewGraphDescription('');
    }
  };

  const handleUpdate = () => {
    updateGraph({ name: editName, description: editDescription });
    if (isSuccessUpdate) {
      setIsEditOpen(false);
    }
  };
  const handleDelete = (id: string) => {
    deleteGraph(id);
  }
  useEffect(() => {
    if (graphData && isEditOpen) {
      setEditName(graphData.name);
      setEditDescription(graphData.description);
    }
  }, [graphData, isEditOpen]);

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto  pt-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Workflows</h1>
          <p className="text-muted-foreground">
            Create and manage your AI agent workflows
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search graphs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Agent
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Create New Agent
                </DialogTitle>
                <DialogDescription>
                  Give your new AI agent a name and description.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Customer Support Bot"
                    value={newGraphName}
                    onChange={(e) => setNewGraphName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description </Label>
                  <Textarea
                    id="description"
                    placeholder="What does this agent do?"
                    value={newGraphDescription}
                    onChange={(e) => setNewGraphDescription(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreate} disabled={!newGraphName.trim() || !newGraphDescription.trim()}>
                  Create Agent
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Edit Agent
                </DialogTitle>
                <DialogDescription>
                  Update your  AI agent  name and description.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Customer Support Bot"
                    value={editName || graphData?.name}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="What does this agent do?"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdate} >
                  Update Agent
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>


        </div>
        {filteredGraphs?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGraphs?.map((workflow) => (
              <WorkflowCard
                key={workflow.id}
                workflow={workflow}
                onEdit={handleOpenEdit}
                onDuplicate={() => duplicateGraph(workflow.id)}
                onDelete={() => handleDelete(workflow.id)}
                onOpen={() => handleOpenGraph(workflow.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Bot className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {searchQuery ? 'No workflows found' : 'No workflows yet'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery
                ? 'Try adjusting your search query'
                : 'Create your first AI agent to get started'}
            </p>
            {!searchQuery && (
              <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Agent
              </Button>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
