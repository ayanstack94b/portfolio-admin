"use client";

import Link from "next/link";
import {
  LuBot,
  LuMessageSquare,
  LuGitBranch,
  LuCircleCheck,
  LuPlus,
} from "react-icons/lu";

import useChatbot from "@/features/chatbot/hooks/useChatbot";

export default function ChatbotDashboardPage() {
  const { nodes = [], isLoading, error, fetchNodes } = useChatbot();

  const publishedCount = nodes.filter(
    (node) => node.status === "published",
  ).length;

  const draftCount = nodes.filter((node) => node.status === "draft").length;

  const archivedCount = nodes.filter(
    (node) => node.status === "archived",
  ).length;

  const stats = [
    {
      label: "Total Nodes",
      value: nodes.length,
      icon: LuMessageSquare,
    },
    {
      label: "Published",
      value: publishedCount,
      icon: LuCircleCheck,
    },
    {
      label: "Drafts",
      value: draftCount,
      icon: LuGitBranch,
    },
    {
      label: "Archived",
      value: archivedCount,
      icon: LuBot,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A35]">
            Portfolio Management
          </p>

          <h1 className="text-3xl font-semibold text-[#382820]">
            Chatbot Management
          </h1>

          <p className="mt-2 text-sm text-[#382820]/60">
            Manage conversation nodes, chatbot responses and conversation flows.
          </p>
        </div>

        <Link
          href="/dashboard/chatbot/nodes/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C66A35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#A95427]"
        >
          <LuPlus size={18} />
          Create Node
        </Link>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="rounded-2xl border border-[#382820]/10 bg-white p-8 text-center text-sm text-[#382820]/60">
          Loading chatbot data...
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-700">{error}</p>

          <button
            type="button"
            onClick={fetchNodes}
            className="w-fit rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
          >
            Try again
          </button>
        </div>
      )}

      {/* Dashboard Content */}
      {!isLoading && !error && (
        <>
          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#382820]/10 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#382820]/60">{stat.label}</p>

                    <div className="rounded-xl bg-[#C66A35]/10 p-2.5 text-[#C66A35]">
                      <Icon size={20} />
                    </div>
                  </div>

                  <p className="mt-5 text-3xl font-semibold text-[#382820]">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Management Sections */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Conversation Nodes */}
            <Link
              href="/dashboard/chatbot/nodes"
              className="group rounded-2xl border border-[#382820]/10 bg-white p-6 transition hover:border-[#C66A35]/40"
            >
              <LuMessageSquare size={25} className="text-[#C66A35]" />

              <h2 className="mt-4 text-lg font-semibold text-[#382820]">
                Conversation Nodes
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#382820]/60">
                View, edit, organise and manage your predefined chatbot
                responses and conversation paths.
              </p>

              <p className="mt-5 text-sm font-semibold text-[#C66A35] transition group-hover:text-[#A95427]">
                Manage nodes →
              </p>
            </Link>

            {/* Create Conversation Node */}
            <Link
              href="/dashboard/chatbot/nodes/new"
              className="group rounded-2xl border border-[#382820]/10 bg-white p-6 transition hover:border-[#C66A35]/40"
            >
              <LuPlus size={25} className="text-[#C66A35]" />

              <h2 className="mt-4 text-lg font-semibold text-[#382820]">
                Create Conversation Node
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#382820]/60">
                Add a new chatbot response, define matching keywords and create
                conversation paths for visitors.
              </p>

              <p className="mt-5 text-sm font-semibold text-[#C66A35] transition group-hover:text-[#A95427]">
                Create node →
              </p>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
