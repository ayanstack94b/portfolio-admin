import Link from "next/link";
import { LuMessageSquare, LuPlus, LuSearchX } from "react-icons/lu";

export default function NodeEmptyState({ hasNodes = false }) {
  if (!hasNodes) {
    return (
      <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C66A35]/10 text-[#C66A35]">
          <LuMessageSquare size={25} />
        </div>

        <h3 className="text-base font-semibold text-[#382820]">
          No conversation nodes yet
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#382820]/55">
          Start building your chatbot by creating your first conversation node.
          You can add messages, keywords and quick replies.
        </p>

        <Link
          href="/dashboard/chatbot/nodes/new"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C66A35] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#A95427]"
        >
          <LuPlus size={16} />
          Create First Node
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#382820]/5 text-[#382820]/50">
        <LuSearchX size={25} />
      </div>

      <h3 className="text-base font-semibold text-[#382820]">
        No matching nodes found
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#382820]/55">
        No conversation nodes match your current search or status filter. Try
        adjusting your search or selecting another status.
      </p>
    </div>
  );
}
