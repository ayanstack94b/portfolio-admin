import {
  LuMessageSquare,
  LuTag,
  LuPencil,
  LuTrash2,
  LuRefreshCw,
} from "react-icons/lu";

const statusStyles = {
  published: "bg-green-100 text-green-700",
  draft: "bg-orange-100 text-orange-700",
  archived: "bg-stone-100 text-stone-600",
};

export default function NodeTableRow({
  node,
  onEdit,
  onDelete,
  isDeleting = false,
}) {
  const messageCount = Array.isArray(node.messages) ? node.messages.length : 0;

  const keywordCount = Array.isArray(node.keywords) ? node.keywords.length : 0;

  const status = node.status || "unknown";

  return (
    <tr className="transition-colors hover:bg-[#FDFBF9]">
      {/* Node Key */}
      <td className="px-5 py-4">
        <p className="font-semibold text-[#382820]">{node.key || "Untitled"}</p>

        <p className="mt-1 text-xs text-[#382820]/40">ID: {node._id}</p>
      </td>

      {/* Category */}
      <td className="px-5 py-4">
        <span className="text-sm text-[#382820]/70">
          {node.category || "Uncategorized"}
        </span>
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            statusStyles[status] || "bg-stone-100 text-stone-600"
          }`}
        >
          {status}
        </span>
      </td>

      {/* Messages */}
      <td className="px-5 py-4">
        <span className="inline-flex items-center gap-2 text-sm text-[#382820]/70">
          <LuMessageSquare size={15} className="text-[#C66A35]" />
          {messageCount}
        </span>
      </td>

      {/* Keywords */}
      <td className="px-5 py-4">
        <span className="inline-flex items-center gap-2 text-sm text-[#382820]/70">
          <LuTag size={15} className="text-[#C66A35]" />
          {keywordCount}
        </span>
      </td>

      {/* Display Order */}
      <td className="px-5 py-4">
        <span className="text-sm font-medium text-[#382820]/70">
          {node.displayOrder ?? 0}
        </span>
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            title="Edit node"
            aria-label={`Edit ${node.key}`}
            onClick={() => onEdit?.(node)}
            className="rounded-lg border border-[#382820]/10 p-2 text-[#382820]/60 transition hover:border-[#C66A35]/40 hover:bg-[#C66A35]/5 hover:text-[#C66A35]"
          >
            <LuPencil size={15} />
          </button>

          <button
            type="button"
            title="Delete node"
            aria-label={`Delete ${node.key}`}
            disabled={isDeleting}
            onClick={() => onDelete?.(node)}
            className="rounded-lg border border-[#382820]/10 p-2 text-[#382820]/60 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? (
              <LuRefreshCw size={15} className="animate-spin" />
            ) : (
              <LuTrash2 size={15} />
            )}
          </button>
        </div>
      </td>
    </tr>
  );
}
