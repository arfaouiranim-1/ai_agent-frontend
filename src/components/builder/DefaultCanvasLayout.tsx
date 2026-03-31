import dagre from 'dagre';
import { Node, Edge } from '@xyflow/react';
import { WorkflowNode } from '@/types/workflow';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

export const getLayoutedElements = (
  nodes: Node [],
  edges: Edge[],
  direction: 'TB' | 'LR' = 'TB'
) => {
  const isHorizontal = direction === 'LR';

  dagreGraph.setGraph({
    rankdir: direction,
    align: 'UL',
    nodesep: 80,
    ranksep: 80, 
    marginx: 50,
    marginy: 50,
    edgesep: 50, 
  });


  nodes.forEach((node) => {
    if (dagreGraph.hasNode(node.id)) {
      dagreGraph.removeNode(node.id);
    }
  });

  nodes.forEach((node) => {
    const width = 200;
    const height = 80;
    
    dagreGraph.setNode(node.id, {
      width,
      height,
        ...(node.type === 'end' && { rank: 'sink' }),
        
    });
  });

  // Connect edges
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  // Perform layout
  dagre.layout(dagreGraph);


  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);

    return {
      ...node,
      position: {
        x: nodeWithPosition.x - 100, 
        y: nodeWithPosition.y - 40,  
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};