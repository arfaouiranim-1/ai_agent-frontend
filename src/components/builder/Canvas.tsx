import { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  ReactFlowInstance,
  BackgroundVariant,
  EdgeChange,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Download, Settings, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NodePalette from './NodePalette';
import ConfigPanel from './ConfigPanel';
import { BackendEdge, WorkflowNode, WorkflowNodeData } from '@/types/workflow';
import { useToast } from '@/hooks/use-toast';
import { useParams } from 'react-router-dom';
import { Dialog, DialogContent } from '../ui/dialog';
import { nodeTypes, defaultNodeData } from '../nodes/nodes';
import {
  transformBackendNodesToReactFlow,
  transformBackendEdgesToReactFlow
} from '@/lib/workflowTransformers';
import { useCreateEdge, useDeleteEdge } from '@/queries/edges/edges.mutations';
import { useGraphCommitById, useGraphCommits } from '@/queries/graphCommits/graphCommit.queries';
import { getLayoutedElements } from './DefaultCanvasLayout';

let nodeId = 1000;
const getNodeId = () => `node_${nodeId++}`;

const Canvas = () => {
  const { graphId } = useParams<{ graphId: string }>();
  const { toast } = useToast();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const { data: commitHistory, isLoading: isHistoryLoading } =
    useGraphCommits({ graphId: graphId, pageNumber: 0, pageSize: 50 });

  const [currentCommitIndex, setCurrentCommitIndex] = useState(0);

  const commitId = commitHistory?.data.content[currentCommitIndex]?.id;

  const {
    data: latestCommitGraph,
    isLoading: isLatestCommitGraph,
  } = useGraphCommitById(graphId, String(commitId));

  const createEdgeMutation = useCreateEdge();
  const { mutate: deleteEdgeMutation } = useDeleteEdge();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance<any> | null>(null);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [nodeType, setNodeType] = useState<string>();
  const [isEditMode, setIsEditMode] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [selectedEdge, setSelectedEdge] = useState<BackendEdge | null>(null);
  const onEdgeClick = useCallback((event, edge) => {
    event.stopPropagation();
    setSelectedEdge(edge);
  }, []);


  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    edgeId: string;
  } | null>(null);

  const onEdgeContextMenu = useCallback((event, edge) => {
    event.preventDefault();

    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      edgeId: edge.id,
    });
  }, []);

  const deleteEdge = () => {
    if (!contextMenu) return;

    const edge = edges.find(e => e.id === contextMenu.edgeId);
    if (!edge) {
      setContextMenu(null);
      return;
    }

    const sourceNode = nodes.find(n => n.id === edge.source);
    const targetNode = nodes.find(n => n.id === edge.target);

    if (!sourceNode?.data?.backendId || !targetNode?.data?.backendId) {
      toast({
        title: "Cannot delete edge",
        description: "Source or target node not found",
        variant: "destructive",
      });
      setContextMenu(null);
      return;
    }

    setEdges((eds) =>
      eds.filter((e) => e.id !== contextMenu.edgeId)
    );
    setContextMenu(null);

    deleteEdgeMutation(
      {
        graphId: Number(graphId),
        startNodeId: Number(sourceNode.data.backendId),
        nextNodeId: Number(targetNode.data.backendId),
      },
      {
        onError: () => {
          setEdges((eds) => [...eds, edge]);
        },
      }
    );
  };
  const closeMenu = () => setContextMenu(null);
  const styledEdges = edges?.map((edge) => ({
    ...edge,
    style: {
      stroke: edge.id === selectedEdge?.id ? "#2563EB" : "#9CA3AF",
      strokeWidth: edge.id === selectedEdge?.id ? 4 : 2,
      transition: "stroke 0.2s, stroke-width 0.2s",
    },
  }));

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Delete" && selectedEdge?.id) {
        const edge = edges.find(e => e.id === selectedEdge.id);
        if (!edge) {
          setSelectedEdge(null);
          return;
        }

        const sourceNode = nodes.find(n => n.id === edge.source);
        const targetNode = nodes.find(n => n.id === edge.target);

        if (!sourceNode?.data?.backendId || !targetNode?.data?.backendId) {
          toast({
            title: "Cannot delete edge",
            description: "Source or target node not found",
            variant: "destructive",
          });
          return;
        }

        setEdges((eds) => eds.filter((e) => e.id !== selectedEdge.id));
        setSelectedEdge(null);

        deleteEdgeMutation(
          {
            graphId: Number(graphId),
            startNodeId: Number(sourceNode.data.backendId),
            nextNodeId: Number(targetNode.data.backendId),
          },
          {
            onError: () => {
              setEdges((eds) => [...eds, edge]);
            },
          }
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedEdge, edges, nodes, graphId, deleteEdgeMutation, toast]);

  useEffect(() => {
    const handleUndoRedo = (event: KeyboardEvent) => {
      if (!commitHistory?.data.content || commitHistory?.data.content.length === 0) return;

      // Ctrl+Z for Undo
      if ((event.ctrlKey || event.metaKey) && event.key === 'z') {
        event.preventDefault();
        if (currentCommitIndex < commitHistory?.data.content.length - 1) {
          const newIndex = currentCommitIndex + 1;
          setCurrentCommitIndex(newIndex);
          toast({
            title: "Undo",
            description: `Moved to commit ${newIndex + 1} of ${commitHistory?.data.content.length}`,
          });
        } else {
          toast({
            title: "Undo",
            description: "No previous commits available",
            variant: "destructive",
          });
        }
      }

      // Ctrl+Y for Redo
      if ((event.ctrlKey || event.metaKey) && event.key === 'y') {
        event.preventDefault();
        if (currentCommitIndex > 0) {
          const newIndex = currentCommitIndex - 1;
          setCurrentCommitIndex(newIndex);
          toast({
            title: "Redo",
            description: `Moved to commit ${newIndex + 1} of ${commitHistory.data.content.length}`,
          });
        } else {
          toast({
            title: "Redo",
            description: "No next commits available",
            variant: "destructive",
          });
        }
      }
    };

    window.addEventListener("keydown", handleUndoRedo);
    return () => {
      window.removeEventListener("keydown", handleUndoRedo);
    };
  }, [currentCommitIndex, commitHistory, toast]);
  useEffect(() => {
    if (!latestCommitGraph?.nodes) return;

    const transformedNodes = transformBackendNodesToReactFlow(
      latestCommitGraph?.nodes as any
    ).map(node => ({
      ...node,
      data: {
        ...node.data,
        onNodeEdit: handleNodeEdit,
      }
    }));

    const transformedEdges = transformBackendEdgesToReactFlow(
      latestCommitGraph?.edges as any  || []
    );

    const { nodes: layoutedNodes, edges: layoutedEdges } =
      getLayoutedElements(transformedNodes, transformedEdges, 'TB');

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
    setIsInitialLoad(true);

  }, [latestCommitGraph]);

  useEffect(() => {
    if (isInitialLoad && reactFlowInstance && nodes.length > 0) {
      setTimeout(() => {
        reactFlowInstance.fitView({
          padding: 0.2,
          duration: 400,
          maxZoom: 1,
        });
        setIsInitialLoad(false);
      }, 50);
    }
  }, [isInitialLoad, reactFlowInstance, nodes.length, edges.length]);

  const selectedNodeByType = useMemo(() => {
    if (!selectedNode) return null;
    return selectedNode;
  }, [selectedNode]);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;

      const sourceNode = nodes.find(n => n.id === connection.source);
      const targetNode = nodes.find(n => n.id === connection.target);

      if (!sourceNode || !targetNode) {
        toast({
          title: "Connection failed",
          description: "Source or target node not found",
          variant: "destructive",
        });
        return;
      }

      if (!sourceNode.data?.backendId || !targetNode.data?.backendId) {
        toast({
          title: "Cannot connect",
          description: "Please save both nodes before connecting them",
          variant: "destructive",
        });
        return;
      }
      setEdges((eds) => addEdge({
        ...connection,
        animated: false,
      }, eds));

      createEdgeMutation.mutate(
        {
          graphId: Number(graphId),
          startNodeId: Number(sourceNode.data.backendId),
          nextNodeId: Number(targetNode.data.backendId),
        },
        {

          onError: () => {
            setEdges((eds) => eds.filter(
              e => !(e.source === connection.source && e.target === connection.target)
            ));
          },
        }
      );
    },
    [nodes, graphId, createEdgeMutation, setEdges, toast]
  );

  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const deletions = changes.filter(c => c.type === 'remove');

      deletions.forEach((change) => {
        if (change.type === 'remove') {
          const edge = edges.find(e => e.id === change.id);
          if (edge) {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);

            if (sourceNode?.data?.backendId && targetNode?.data?.backendId) {
              onEdgesChange(changes);
              deleteEdgeMutation(
                {
                  graphId: Number(graphId),
                  startNodeId: Number(sourceNode.data.backendId),
                  nextNodeId: Number(targetNode.data.backendId),
                },
                {
                  onError: () => {
                    setEdges((eds) => [...eds, edge]);
                  },
                }
              );
              return;
            }
          }
        }
      });

      const nonDeletions = changes.filter(c => c.type !== 'remove');
      if (nonDeletions.length > 0) {
        onEdgesChange(nonDeletions);
      }
    },
    [edges, nodes, graphId, deleteEdgeMutation, onEdgesChange, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setIsEditMode(false)
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance || !reactFlowWrapper.current) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: any = {
        id: getNodeId(),
        type,
        position,
        data: { ...defaultNodeData[type](), isDraft: true, type },
      };

      setSelectedNode(newNode);
      setNodeType(type);
      setShowConfig(true);
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: WorkflowNode) => {
    setSelectedNode(node);
    setNodeType(node.type);
    setIsEditMode(!node.data?.isDraft);
  }, []);

  const handleNodeEdit = useCallback((nodeId: string) => {
    setNodes((currentNodes) => {
      const nodeToEdit = currentNodes.find(n => n.id === nodeId);
      if (!nodeToEdit) return currentNodes;

      setSelectedNode(nodeToEdit);
      setNodeType(nodeToEdit.type);
      setIsEditMode(true);
      setShowConfig(true);

      return currentNodes;
    });
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null)
  }, []);

  const updateNodeData = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: { ...node.data, ...data, isDraft: false } ,
            };
          }
          return node;
        })
      );

      setSelectedNode((prev) =>
        prev && prev.id === nodeId
          ? { ...prev, data: { ...prev.data, ...data, isDraft: false }  }
          : prev
      );
    },
    [setNodes]
  );

  const handleCancelConfig = useCallback(() => {
    if (selectedNode?.data?.isDraft) {
      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
    }
    setShowConfig(false);
    setSelectedNode(null);
    setNodeType(undefined);
  }, [selectedNode, setNodes]);

  const handleReLayout = useCallback(() => {
    const { nodes: layoutedNodes, edges: layoutedEdges } =
      getLayoutedElements(nodes, edges, 'TB');

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);

    setTimeout(() => {
      reactFlowInstance?.fitView({
        padding: 0.2,
        duration: 400,
        maxZoom: 1,
      });
    }, 50);
  }, [nodes, edges, reactFlowInstance, setNodes, setEdges]);

  if (isLatestCommitGraph && nodes.length === 0) {
    return (
      <div className="flex flex-1 h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading workflow...</p>
        </div>
      </div>
    );
  }

  return (
    <div onClick={closeMenu} className="flex flex-1 h-full overflow-hidden relative pt-14" >
      <NodePalette/>
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-card border-border rounded-sm p-4 z-40"
          style={{
            top: contextMenu.y,
            left: contextMenu.x,
            position: "absolute",
          }}
        >
          <div onClick={deleteEdge} className=" flex items-center cursor-pointer">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Edge
          </div>
        </div>
      )}

      <div className="flex-1 h-full" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={styledEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={onConnect}
          onInit={(instance) => setReactFlowInstance(instance)}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          onEdgeClick={onEdgeClick}
          onEdgeContextMenu={onEdgeContextMenu}
          fitView
          // fitViewOptions={{
          //   padding: 0.2,
          //   minZoom: 0.2,
          //   maxZoom: 1.2,
          // }}
          snapToGrid
          snapGrid={[15, 15]}
          className="bg-nodebg"
          attributionPosition="bottom-left"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={15}
            size={1.5}
            color="hsl(var(--canvas-grid))"
          />
          <Controls orientation="horizontal" />

          <div className="absolute pt-2 right-4 z-50 flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={handleReLayout}
              title="Re-layout graph"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </Button>
            <Button size="icon" variant="secondary">
              <Download className="w-4 h-4" />
            </Button>
          </div>

        </ReactFlow>
      </div>

      <Dialog
        open={showConfig && !!selectedNodeByType}
        onOpenChange={(open) => {
          if (!open) {
            handleCancelConfig();
          }
        }}
      >
        <DialogContent className='max-h-[90%] overflow-auto'>
          <div className="flex flex-col justify-center content-center align-center pt-3 gap-2">
            <div className="flex justify-center content-center align-center pt-3 gap-2">
              <Settings className="w-4 h-4" />
              <div>Node Config</div>
            </div>
            <ConfigPanel
              node={selectedNodeByType}
              onUpdate={updateNodeData}
              onClose={() => setShowConfig(false)}
              onCancel={handleCancelConfig}
              nodeType={nodeType}
              isEditMode={isEditMode}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Canvas;