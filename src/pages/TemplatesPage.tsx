import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, MessageSquare, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const templates = [
  {
    id: 'welcome',
    name: 'Welcome Bot',
    description: 'Greet new visitors and collect their information',
    icon: Users,
    nodes: 4,
  },
  {
    id: 'faq',
    name: 'FAQ Assistant',
    description: 'Answer frequently asked questions automatically',
    icon: MessageSquare,
    nodes: 6,
  },
  {
    id: 'lead',
    name: 'Lead Generator',
    description: 'Qualify leads and capture contact information',
    icon: Zap,
    nodes: 5,
  },
  {
    id: 'support',
    name: 'Support Ticket',
    description: 'Collect issue details and create support tickets',
    icon: Bot,
    nodes: 7,
  },
];

export default function TemplatesPage() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto  pt-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Starter Templates</h1>
          <p className="text-muted-foreground">
            Get started quickly with pre-built workflow templates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((template) => (
            <Card
              key={template.id}
              className="hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <template.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {template.nodes} nodes
                  </span>
                  <Button size="sm" variant="outline">
                    Use Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
