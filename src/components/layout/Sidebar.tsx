import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, Workflow, BookTemplate, LogOut, ChevronLeft, ChevronRight, UserCog, PanelLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { icon: UserCog, label: 'Profile & Settings', path: '/settings' },
  { icon: Workflow, label: 'Workflows', path: '/' },
  { icon: BookTemplate, label: 'Starter Templates', path: '/templates' },
];

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={cn(
        'fixed left-0 top-14 bottom-0 z-40 bg-card border-r transition-all duration-300 flex flex-col',
        isExpanded ? 'w-52' : 'w-16'
      )}
    >
    <div className="flex items-end justify-end p-2 border-b">
        <Button
        variant="ghost"
        size="sm"
        className={cn(
          ' justify-center h-11 w-11',
          isExpanded && 'justify-end'
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <PanelLeft className="h-5 w-5 shrink-0" />
      </Button>
    </div>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Tooltip key={item.path} delayDuration={0}>
              <TooltipTrigger asChild>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-3 h-11',
                    isActive && 'bg-primary/10 text-primary hover:bg-primary/15',
                    !isExpanded && 'justify-center px-0'
                  )}
                  onClick={() => navigate(item.path)}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {isExpanded && (
                    <span className="text-sm font-medium truncate">{item.label}</span>
                  )}
                </Button>
              </TooltipTrigger>
              {!isExpanded && (
                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="border-t p-2 space-y-1">
        {/* Logout */}
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                'w-full justify-start gap-3 h-11 text-muted-foreground hover:text-destructive',
                !isExpanded && 'justify-center px-0'
              )}
            >
              <LogOut className="h-5 w-5 shrink-0" />
              {isExpanded && <span className="text-sm font-medium">Logout</span>}
            </Button>
          </TooltipTrigger>
          {!isExpanded && (
            <TooltipContent side="right">
              <p>Logout</p>
            </TooltipContent>
          )}
        </Tooltip>

        {/* Expand/Collapse Toggle */}

      </div>
    </aside>
  );
}
