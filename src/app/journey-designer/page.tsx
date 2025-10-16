'use client';

import { useCallback } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockJourneys } from '@/data/mockData';
import { GitBranch, Plus, Play, Save, Eye } from 'lucide-react';
import {
  ReactFlow,
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
} from '@xyflow/react';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'input',
    data: { label: 'Trigger: No Rx in 6 months' },
    position: { x: 250, y: 0 },
    style: {
      background: 'var(--primary)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '12px 16px',
      fontSize: '14px',
      fontWeight: '500',
    },
  },
  {
    id: '2',
    data: { label: 'Email: Disease Education' },
    position: { x: 250, y: 100 },
    style: {
      background: 'var(--surface)',
      color: 'var(--foreground)',
      border: '2px solid var(--border)',
      borderRadius: '12px',
      padding: '12px 16px',
      fontSize: '14px',
    },
  },
  {
    id: '3',
    data: { label: 'Wait: 7 days' },
    position: { x: 250, y: 200 },
    style: {
      background: 'var(--accent-light)',
      color: 'var(--accent)',
      border: '2px dashed var(--accent)',
      borderRadius: '12px',
      padding: '8px 12px',
      fontSize: '12px',
    },
  },
  {
    id: '4',
    data: { label: 'Field Rep: In-person Visit' },
    position: { x: 250, y: 300 },
    style: {
      background: 'var(--surface)',
      color: 'var(--foreground)',
      border: '2px solid var(--border)',
      borderRadius: '12px',
      padding: '12px 16px',
      fontSize: '14px',
    },
  },
  {
    id: '5',
    data: { label: 'Wait: 14 days' },
    position: { x: 250, y: 400 },
    style: {
      background: 'var(--accent-light)',
      color: 'var(--accent)',
      border: '2px dashed var(--accent)',
      borderRadius: '12px',
      padding: '8px 12px',
      fontSize: '12px',
    },
  },
  {
    id: '6',
    type: 'output',
    data: { label: 'Webinar: Expert Deep Dive' },
    position: { x: 250, y: 500 },
    style: {
      background: 'var(--success)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '12px 16px',
      fontSize: '14px',
      fontWeight: '500',
    },
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'var(--primary)', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', style: { stroke: 'var(--border)', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: 'var(--accent)', strokeWidth: 2 } },
  { id: 'e4-5', source: '4', target: '5', style: { stroke: 'var(--border)', strokeWidth: 2 } },
  { id: 'e5-6', source: '5', target: '6', animated: true, style: { stroke: 'var(--success)', strokeWidth: 2 } },
];

export default function JourneyDesignerPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Customer Journey Designer</h1>
          <p className="text-foreground-secondary">
            Build and orchestrate personalized HCP engagement journeys
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="md">
            <Eye className="w-5 h-5 mr-2" />
            Preview
          </Button>
          <Button variant="outline" size="md">
            <Save className="w-5 h-5 mr-2" />
            Save Draft
          </Button>
          <Button variant="primary" size="md">
            <Play className="w-5 h-5 mr-2" />
            Activate Journey
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Journey Templates Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <h3 className="text-lg font-semibold text-foreground mb-4">Journey Templates</h3>
            <div className="space-y-3">
              {mockJourneys.slice(0, 3).map((journey) => (
                <div
                  key={journey.id}
                  className="p-3 bg-background hover:bg-border-light rounded-lg cursor-pointer transition-colors border border-border-light"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <GitBranch className="w-4 h-4 text-primary mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-foreground truncate">{journey.name}</h4>
                      <p className="text-xs text-foreground-secondary line-clamp-2 mt-1">
                        {journey.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-foreground-secondary">
                    <Badge variant="accent" size="sm">
                      {journey.touchpoints.length} steps
                    </Badge>
                    <span>{journey.hcpCount} HCPs</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-foreground mb-4">Add Components</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Email Touchpoint
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Field Rep Visit
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Webinar Event
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Wait Period
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Decision Split
              </Button>
            </div>
          </Card>
        </div>

        {/* Flow Builder Canvas */}
        <div className="lg:col-span-3">
          <Card padding="none" className="h-[700px] overflow-hidden">
            <div className="p-4 border-b border-border-light bg-background">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">New Prescriber Onboarding</h3>
                  <p className="text-sm text-foreground-secondary">Multi-touch engagement sequence</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="md">
                    Draft
                  </Badge>
                  <Badge variant="default" size="md">
                    6 touchpoints
                  </Badge>
                </div>
              </div>
            </div>
            <div className="h-[calc(100%-80px)]">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
                style={{ background: 'var(--background)' }}
              >
                <Background color="var(--border)" gap={16} />
                <Controls
                  style={{
                    button: {
                      background: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--foreground)',
                    },
                  }}
                />
                <MiniMap
                  nodeColor={(node) => {
                    if (node.type === 'input') return 'var(--primary)';
                    if (node.type === 'output') return 'var(--success)';
                    return 'var(--surface)';
                  }}
                  maskColor="rgba(0, 0, 0, 0.1)"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                />
              </ReactFlow>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
