import NodeTableRow from "./NodeTableRow";

const columns = [
  "Conversation Node",
  "Category",
  "Status",
  "Messages",
  "Keywords",
  "Order",
  "Actions",
];

export default function NodeTable({
  nodes = [],
  onEdit,
  onDelete,
  deletingId = null,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-left">
        {/* Table Header */}
        <thead>
          <tr className="border-b border-[#382820]/10 bg-[#FCFAF8] text-xs font-semibold uppercase tracking-wider text-[#382820]/50">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={`px-5 py-4 ${
                  column === "Actions" ? "text-right" : ""
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-[#382820]/[0.07]">
          {nodes.map((node) => (
            <NodeTableRow
              key={node._id}
              node={node}
              onEdit={onEdit}
              onDelete={onDelete}
              isDeleting={deletingId === node._id}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
