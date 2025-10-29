import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { WorkflowSidebar } from "@/components/workflow-sidebar";
import { WorkflowContent } from "@/components/workflow-content";
import { Workflow, ChecklistState } from "@shared/schema";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [completedNodes, setCompletedNodes] = useState<Set<string>>(new Set());
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const { data: workflow, isLoading } = useQuery<Workflow>({
    queryKey: ["/api/workflow"],
  });

  useEffect(() => {
    const stored = localStorage.getItem("workflow-completed-nodes");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCompletedNodes(new Set(parsed));
      } catch (e) {
        console.error("Failed to parse stored completion state");
      }
    }
  }, []);

  const toggleNodeCompletion = (nodeId: string) => {
    setCompletedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      localStorage.setItem("workflow-completed-nodes", JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  };

  const scrollToNode = (nodeId: string) => {
    setActiveNodeId(nodeId);
    const element = document.getElementById(`node-${nodeId}`);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const totalNodes = workflow?.phases.reduce((acc, phase) => acc + phase.nodes.length, 0) || 0;
  const completedCount = completedNodes.size;
  const progressPercentage = totalNodes > 0 ? (completedCount / totalNodes) * 100 : 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" data-testid="spinner-loading" />
          <p className="text-sm text-muted-foreground" data-testid="text-loading">Loading workflow...</p>
        </div>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p className="text-sm text-muted-foreground" data-testid="text-no-data">No workflow data found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <WorkflowSidebar
          workflow={workflow}
          completedNodes={completedNodes}
          activeNodeId={activeNodeId}
          onNodeClick={scrollToNode}
          onToggleCompletion={toggleNodeCompletion}
          progressPercentage={progressPercentage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-80' : 'lg:ml-0'}`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <WorkflowContent
              workflow={workflow}
              completedNodes={completedNodes}
              activeNodeId={activeNodeId}
              onNodeClick={scrollToNode}
            />
          </div>
        </main>

        {!sidebarOpen && (
          <Button
            onClick={() => setSidebarOpen(true)}
            variant="secondary"
            size="icon"
            className="fixed left-4 top-4 z-40"
            data-testid="button-open-sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
