"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

import useChatbot from "@/features/chatbot/hooks/useChatbot";

import NodePageHeader from "@/features/chatbot/components/nodes/NodePageHeader";
import NodeStatusSummary from "@/features/chatbot/components/nodes/NodeStatusSummary";
import NodeFilters from "@/features/chatbot/components/nodes/NodeFilters";
import NodeTable from "@/features/chatbot/components/nodes/NodeTable";
import NodeEmptyState from "@/features/chatbot/components/nodes/NodeEmptyState";
import NodeErrorState from "@/features/chatbot/components/nodes/NodeErrorState";

import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function ChatbotNodesPage() {
  const router = useRouter();

  const { nodes = [], isLoading, error, fetchNodes, deleteNode } = useChatbot();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [actionError, setActionError] = useState("");

  // Search and filter nodes
  const filteredNodes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return nodes
      .filter((node) => {
        const matchesSearch =
          !query ||
          node.key?.toLowerCase().includes(query) ||
          node.category?.toLowerCase().includes(query);

        const matchesStatus =
          activeFilter === "all" || node.status === activeFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [nodes, search, activeFilter]);

  // Navigate to edit page
  const handleEdit = (node) => {
    router.push(`/dashboard/chatbot/nodes/${node._id}/edit`);
  };

  // Open delete confirmation
  const handleDelete = (node) => {
    setActionError("");
    setSelectedNode(node);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    if (deletingId) return;
    setSelectedNode(null);
  };

  // Confirm and execute deletion

const handleConfirmDelete = async () => {
  if (!selectedNode || deletingId) return;

  const node = selectedNode;

  setDeletingId(node._id);
  setActionError("");

  try {
    const result = await deleteNode(node._id);

    if (result.success) {
      setSelectedNode(null);

      await Swal.fire({
        icon: "success",
        title: "Node Deleted Successfully",
        text: `"${node.key}" has been deleted.`,
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
        background: "#FDFBF9",
        color: "#382820",
      });
    } else {
      setSelectedNode(null);

      await Swal.fire({
        icon: "warning",
        title: "Cannot Delete Node",
        text: result.message,
        confirmButtonText: "Understood",
        confirmButtonColor: "#C66A35",
        background: "#FDFBF9",
        color: "#382820",
      });
    }
  } catch (err) {
    await Swal.fire({
      icon: "error",
      title: "Something Went Wrong",
      text: err.message || "An unexpected error occurred.",
      confirmButtonColor: "#C66A35",
      background: "#FDFBF9",
      color: "#382820",
    });
  } finally {
    setDeletingId(null);
  }
};


  // Refresh nodes
  const handleRetry = () => {
    setActionError("");
    fetchNodes();
  };

  return (
    <div className="space-y-7 pb-10">
      <NodePageHeader />

      <NodeStatusSummary
        nodes={nodes}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <div className="overflow-hidden rounded-2xl border border-[#382820]/10 bg-white">
        <NodeFilters
          search={search}
          onSearchChange={setSearch}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onRefresh={handleRetry}
          isLoading={isLoading}
          resultCount={filteredNodes.length}
        />

        {(error || actionError) && (
          <div className="p-4">
            <NodeErrorState
              message={
                actionError ||
                (typeof error === "string" ? error : error?.message) ||
                "Unable to load conversation nodes."
              }
              onRetry={handleRetry}
              isRetrying={isLoading}
            />
          </div>
        )}

        {isLoading && nodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C66A35]/20 border-t-[#C66A35]" />

            <p className="text-sm text-[#382820]/55">
              Loading conversation nodes...
            </p>
          </div>
        ) : filteredNodes.length === 0 ? (
          <NodeEmptyState hasNodes={nodes.length > 0} />
        ) : (
          <NodeTable
            nodes={filteredNodes}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}

        {!isLoading && filteredNodes.length > 0 && (
          <div className="border-t border-[#382820]/10 px-5 py-4">
            <p className="text-xs text-[#382820]/50">
              Showing {filteredNodes.length} of {nodes.length} conversation
              nodes
            </p>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(selectedNode)}
        title="Delete conversation node?"
        message={
          selectedNode
            ? `You are about to permanently delete "${selectedNode.key}". This action cannot be undone.`
            : ""
        }
        confirmText="Delete Node"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isLoading={Boolean(deletingId)}
        variant="danger"
      />
    </div>
  );
}
