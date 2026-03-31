import { MoreHorizontal, Edit, Copy, Trash2, Workflow } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { GraphItem } from '@/types/graphs.types';

interface WorkflowCardProps {
  workflow: GraphItem;
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

export function WorkflowCard({ workflow, onEdit, onDuplicate, onDelete ,onOpen}: WorkflowCardProps) {
  return (
    <Card  className="group hover:shadow-lg transition-all duration-200 hover:border-primary/50 cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Workflow className="w-5 h-5 text-primary" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold">{workflow.name}</CardTitle>
              <Badge
               // variant={workflow.status === 'active' ? 'default' : 'secondary'}
               variant='default'
               className='bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20'
                // className={
                //   workflow.status === 'active'
                //     ? 'bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20'
                //     : ''
                // }
              >
                {/* {workflow.status === 'active' ? 'Active' : 'Draft'} */}
                Active
              </Badge>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
                 <DropdownMenuItem onClick={() => onOpen(workflow.id)}>
                <Edit className="h-4 w-4 mr-2" />
                Open
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit(workflow.id)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(workflow.id)}>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(workflow.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent>
        <CardDescription className="line-clamp-2 mb-3">
          {workflow.description || 'No description'}
        </CardDescription>
        <p className="text-xs text-muted-foreground">
          {/* Updated {format(workflow.updatedAt, 'MMM d, yyyy')} */}
          Updated 18/01/2026
        </p>
      </CardContent>
    </Card>
  );
}
