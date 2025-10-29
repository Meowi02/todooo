import { Workflow } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";

interface WorkflowContentProps {
  workflow: Workflow;
  completedNodes: Set<string>;
  activeNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
}

export function WorkflowContent({
  workflow,
  completedNodes,
  activeNodeId,
  onNodeClick,
}: WorkflowContentProps) {
  const getNodeTypeBadgeColor = (type: string): string => {
    if (type.includes("webhook")) return "default";
    if (type.includes("switch")) return "secondary";
    if (type.includes("code")) return "outline";
    if (type.includes("httpRequest")) return "secondary";
    if (type.includes("agent")) return "default";
    if (type.includes("set")) return "outline";
    return "secondary";
  };

  const getNodeTypeLabel = (type: string): string => {
    if (type.includes("webhook")) return "Webhook";
    if (type.includes("switch")) return "Switch";
    if (type.includes("code")) return "Code";
    if (type.includes("httpRequest")) return "HTTP";
    if (type.includes("agent")) return "AI Agent";
    if (type.includes("set")) return "Set";
    if (type.includes("emailSend")) return "Email";
    return "Node";
  };

  return (
    <div className="space-y-16">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold text-foreground tracking-tight" data-testid="text-workflow-title">
          {workflow.name}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-3xl" data-testid="text-workflow-description">
          {workflow.description}
        </p>
      </header>

      {workflow.phases.map((phase, phaseIndex) => (
        <section key={phase.id} className="space-y-6" data-testid={`section-phase-${phase.id}`}>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold" data-testid={`badge-phase-number-${phase.id}`}>
              {phaseIndex + 1}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground tracking-tight" data-testid={`text-phase-name-${phase.id}`}>
                {phase.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-1" data-testid={`text-phase-description-${phase.id}`}>
                {phase.description}
              </p>
            </div>
          </div>

          <div className="space-y-4 pl-10 border-l-2 border-border ml-4">
            {phase.nodes.map((node, nodeIndex) => (
              <Card
                key={node.id}
                id={`node-${node.id}`}
                className={`p-6 transition-all scroll-mt-20 ${
                  activeNodeId === node.id
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-background'
                    : ''
                }`}
                data-testid={`card-node-${node.id}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {completedNodes.has(node.id) ? (
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" data-testid={`icon-completed-${node.id}`} />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" data-testid={`icon-pending-${node.id}`} />
                      )}
                      <div>
                        <h3 className="text-xl font-semibold text-foreground" data-testid={`text-node-title-${node.id}`}>
                          {node.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={getNodeTypeBadgeColor(node.type)} className="text-xs" data-testid={`badge-node-type-${node.id}`}>
                            {getNodeTypeLabel(node.type)}
                          </Badge>
                          <span className="text-xs text-muted-foreground font-mono" data-testid={`text-node-id-${node.id}`}>
                            {node.id}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2" data-testid={`heading-purpose-${node.id}`}>Purpose</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-purpose-${node.id}`}>
                        {node.purpose}
                      </p>
                    </div>

                    {node.description && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2" data-testid={`heading-description-${node.id}`}>Description</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-description-${node.id}`}>
                          {node.description}
                        </p>
                      </div>
                    )}

                    {node.parameters && Object.keys(node.parameters).length > 0 && (
                      <div className="pt-4 border-t border-border">
                        <h4 className="text-sm font-medium text-foreground mb-3" data-testid={`heading-parameters-${node.id}`}>Parameters</h4>
                        <div className="space-y-2">
                          {Object.entries(node.parameters)
                            .filter(([key]) => !['options', 'typeVersion'].includes(key))
                            .map(([key, value]) => (
                              <div key={key} className="grid grid-cols-3 gap-4 text-sm" data-testid={`param-${node.id}-${key}`}>
                                <span className="text-muted-foreground font-medium truncate">
                                  {key}
                                </span>
                                <span className="col-span-2 text-foreground font-mono text-xs break-all">
                                  {typeof value === 'object' 
                                    ? JSON.stringify(value).substring(0, 200)
                                    : String(value).substring(0, 200)
                                  }
                                </span>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {node.connections && node.connections.length > 0 && (
                      <div className="pt-4 border-t border-border">
                        <h4 className="text-sm font-medium text-foreground mb-3" data-testid={`heading-connections-${node.id}`}>Connections</h4>
                        <div className="flex flex-wrap gap-2" data-testid={`list-connections-${node.id}`}>
                          {node.connections.map((connId) => {
                            const connectedNode = workflow.phases
                              .flatMap(p => p.nodes)
                              .find(n => n.id === connId);
                            return connectedNode ? (
                              <button
                                key={connId}
                                onClick={() => onNodeClick(connId)}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-muted hover-elevate text-xs font-medium text-foreground transition-colors"
                                data-testid={`button-connection-${node.id}-to-${connId}`}
                              >
                                <ArrowRight className="w-3 h-3" />
                                {connectedNode.name}
                              </button>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}

      <footer className="text-center py-8 border-t border-border">
        <p className="text-sm text-muted-foreground">
          Complete the checklist by marking nodes as you review them
        </p>
      </footer>
    </div>
  );
}
