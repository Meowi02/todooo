import { Workflow } from "@shared/schema";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown, ChevronRight, ChevronLeft, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface WorkflowSidebarProps {
  workflow: Workflow;
  completedNodes: Set<string>;
  activeNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
  onToggleCompletion: (nodeId: string) => void;
  progressPercentage: number;
  isOpen: boolean;
  onToggle: () => void;
}

export function WorkflowSidebar({
  workflow,
  completedNodes,
  activeNodeId,
  onNodeClick,
  onToggleCompletion,
  progressPercentage,
  isOpen,
  onToggle,
}: WorkflowSidebarProps) {
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(
    new Set(workflow.phases.map(p => p.id))
  );

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev => {
      const newSet = new Set(prev);
      if (newSet.has(phaseId)) {
        newSet.delete(phaseId);
      } else {
        newSet.add(phaseId);
      }
      return newSet;
    });
  };

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-screen w-80 bg-sidebar border-r border-sidebar-border z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:hidden'
        }`}
        data-testid="sidebar-workflow"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-sidebar-foreground tracking-tight" data-testid="text-sidebar-workflow-title">
                {workflow.name}
              </h1>
              <p className="text-xs text-muted-foreground mt-1" data-testid="text-sidebar-workflow-description">
                {workflow.description}
              </p>
            </div>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="icon"
              className="lg:flex hidden ml-2"
              data-testid="button-close-sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="icon"
              className="lg:hidden ml-2"
              data-testid="button-close-sidebar-mobile"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="px-6 py-4 border-b border-sidebar-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide" data-testid="text-progress-label">
                Progress
              </span>
              <span className="text-xs font-semibold text-sidebar-foreground" data-testid="text-progress-count">
                {completedNodes.size} / {workflow.phases.reduce((acc, p) => acc + p.nodes.length, 0)}
              </span>
            </div>
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
                data-testid="progress-bar"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {workflow.phases.map((phase) => (
                <div key={phase.id} className="space-y-2">
                  <button
                    onClick={() => togglePhase(phase.id)}
                    className="flex items-center gap-2 w-full text-left hover-elevate rounded-lg px-3 py-2 transition-colors group"
                    data-testid={`button-toggle-phase-${phase.id}`}
                  >
                    {expandedPhases.has(phase.id) ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-sidebar-foreground uppercase tracking-wide" data-testid={`text-phase-name-sidebar-${phase.id}`}>
                      {phase.name}
                    </span>
                    <span className="ml-auto text-xs text-muted-foreground" data-testid={`text-phase-count-${phase.id}`}>
                      {phase.nodes.filter(n => completedNodes.has(n.id)).length}/{phase.nodes.length}
                    </span>
                  </button>

                  {expandedPhases.has(phase.id) && (
                    <div className="space-y-1 pl-3">
                      {phase.nodes.map((node) => (
                        <div
                          key={node.id}
                          className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all hover-elevate ${
                            activeNodeId === node.id
                              ? 'bg-sidebar-accent'
                              : ''
                          }`}
                          onClick={() => onNodeClick(node.id)}
                          data-testid={`checklist-item-${node.id}`}
                        >
                          <Checkbox
                            checked={completedNodes.has(node.id)}
                            onCheckedChange={(checked) => {
                              onToggleCompletion(node.id);
                            }}
                            className="mt-0.5 flex-shrink-0"
                            onClick={(e) => e.stopPropagation()}
                            data-testid={`checkbox-${node.id}`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium leading-relaxed ${
                              completedNodes.has(node.id)
                                ? 'text-muted-foreground line-through'
                                : 'text-sidebar-foreground'
                            }`} data-testid={`text-node-name-${node.id}`}>
                              {node.name}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2" data-testid={`text-node-purpose-preview-${node.id}`}>
                              {node.purpose}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
          data-testid="sidebar-overlay"
        />
      )}
    </>
  );
}
