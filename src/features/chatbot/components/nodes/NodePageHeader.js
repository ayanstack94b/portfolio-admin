"use client";

import Link from "next/link";
import { LuBot, LuPlus } from "react-icons/lu";

export default function NodePageHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        {/* Breadcrumb */}
        <div className="mb-2 flex items-center gap-2 text-sm text-[#382820]/50">
          <LuBot size={16} />

          <span>Chatbot Management</span>

          <span>/</span>

          <span className="font-medium text-[#382820]">Conversation Nodes</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-semibold tracking-tight text-[#382820]">
          Conversation Nodes
        </h1>

        <p className="mt-2 text-sm text-[#382820]/60">
          Manage chatbot conversation flows, messages and quick replies.
        </p>
      </div>

      {/* Create Node */}
      <Link
        href="/dashboard/chatbot/nodes/new"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C66A35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#A95427]"
      >
        <LuPlus size={18} />
        Create Node
      </Link>
    </div>
  );
}
