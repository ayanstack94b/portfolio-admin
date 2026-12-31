"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  MessageSquare,
  Tags,
  GitBranch,
  Link as LinkIcon,
  LoaderCircle,
} from "lucide-react";

import {
  createChatbotNode,
  getAllChatbotNodes,
} from "@/features/chatbot/services/chatbotService";

const initialForm = {
  key: "contact",
  category: "Enquiry",
  status: "draft",
  displayOrder: 8,
  messages: [
    "If you would like to get in touch with Ayon, I can help you with that.",
    "Whether you have a project idea, a collaboration proposal or a general question, you can reach out through the contact form.",
    "Share some details about what you have in mind, and Ayon can review your enquiry and get back to you.",
  ],
  keywords: [
    "contact",
    "contact ayon",
    "get in touch",
    "send an enquiry",
    "project enquiry",
    "hire ayon",
    "work with ayon",
    "collaboration",
    "contact details",
    "talk about a project",
    "reach out",
  ],
  options: [
    { label: "Start a project", nextNode: "start-project" },
    { label: "Explore pricing", nextNode: "pricing" },
    { label: "Explore previous work", nextNode: "portfolio-projects" },
  ],
  links: [],
};

const inputClass =
  "w-full rounded-xl border border-[#e9e0d8] bg-white px-4 py-3 text-sm text-[#382820] outline-none transition placeholder:text-stone-400 focus:border-[#C66A35] focus:ring-2 focus:ring-[#C66A35]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#382820]";

const sectionClass = "rounded-2xl border border-[#e9e0d8] bg-white p-5 sm:p-7";

export default function CreateChatbotNodePage() {
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [availableNodes, setAvailableNodes] = useState([]);
  const [isLoadingNodes, setIsLoadingNodes] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadNodes = async () => {
      try {
        const nodes = await getAllChatbotNodes();

        if (!ignore) {
          setAvailableNodes(Array.isArray(nodes) ? nodes : []);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.message || "Unable to load existing conversation nodes.",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoadingNodes(false);
        }
      }
    };

    loadNodes();

    return () => {
      ignore = true;
    };
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const updateArrayItem = (field, index, value) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    }));
  };

  const addArrayItem = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: [...current[field], value],
    }));
  };

  const removeArrayItem = (field, index) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const updateOption = (index, field, value) => {
    setForm((current) => ({
      ...current,
      options: current.options.map((option, optionIndex) =>
        optionIndex === index ? { ...option, [field]: value } : option,
      ),
    }));
  };

  const updateLink = (index, field, value) => {
    setForm((current) => ({
      ...current,
      links: current.links.map((link, linkIndex) =>
        linkIndex === index ? { ...link, [field]: value } : link,
      ),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const cleanedMessages = form.messages
      .map((message) => message.trim())
      .filter(Boolean);

    const cleanedKeywords = form.keywords
      .map((keyword) => keyword.trim())
      .filter(Boolean);

    const cleanedOptions = form.options
      .map((option) => ({
        label: option.label.trim(),
        nextNode: option.nextNode.trim(),
      }))
      .filter((option) => option.label && option.nextNode);

    const cleanedLinks = form.links
      .map((link) => ({
        label: link.label.trim(),
        url: link.url.trim(),
        type: link.type.trim() || "external",
      }))
      .filter((link) => link.label && link.url);

    if (!form.key.trim() || !form.category.trim()) {
      setError("Node key and category are required.");
      return;
    }

    if (cleanedMessages.length === 0) {
      setError("Add at least one bot message.");
      return;
    }

    if (cleanedOptions.length !== form.options.length) {
      setError("Complete or remove any unfinished conversation options.");
      return;
    }

    if (cleanedLinks.length !== form.links.length) {
      setError("Complete or remove any unfinished links.");
      return;
    }

    setIsSaving(true);

    try {
      await createChatbotNode({
        ...form,
        key: form.key.trim().toLowerCase(),
        category: form.category.trim(),
        displayOrder: Number(form.displayOrder),
        messages: cleanedMessages,
        keywords: cleanedKeywords,
        options: cleanedOptions,
        links: cleanedLinks,
      });

      router.push("/dashboard/chatbot/nodes");
    } catch (err) {
      setError(err.message || "Unable to create conversation node.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/chatbot/nodes")}
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-[#C66A35]"
          >
            <ArrowLeft size={16} />
            Back to conversation nodes
          </button>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A35]">
            Chatbot Management
          </p>

          <h1 className="text-3xl font-semibold text-[#382820]">
            Create Conversation Node
          </h1>

          <p className="mt-2 text-sm text-[#382820]/60">
            Create a new response node and define how visitors can continue the
            conversation.
          </p>
        </div>

        <span className="w-fit rounded-full bg-orange-50 px-4 py-2 text-xs font-semibold capitalize text-orange-700">
          New Node · Draft
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <section className={sectionClass}>
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#382820]">
              <MessageSquare size={19} className="text-[#C66A35]" />
              Basic Information
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Define the identity and organisation of this conversation node.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Node Key</label>
              <input
                required
                value={form.key}
                onChange={(event) => updateField("key", event.target.value)}
                placeholder="example: contact"
                className={inputClass}
              />
              <p className="mt-2 text-xs text-stone-400">
                Unique lowercase identifier. Use hyphens between words.
              </p>
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <input
                required
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
                placeholder="Example: Enquiry"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <select
                value={form.status}
                onChange={(event) => updateField("status", event.target.value)}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Display Order</label>
              <input
                type="number"
                min="0"
                value={form.displayOrder}
                onChange={(event) =>
                  updateField("displayOrder", event.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Bot Messages */}
        <section className={sectionClass}>
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#382820]">
              Bot Messages
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              The responses displayed to visitors. Add between 1 and 10
              messages.
            </p>
          </div>

          <div className="space-y-4">
            {form.messages.map((message, index) => (
              <div key={index}>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-[#382820]">
                    Message {index + 1}
                  </label>

                  {form.messages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("messages", index)}
                      className="rounded-lg p-2 text-stone-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(event) =>
                    updateArrayItem("messages", index, event.target.value)
                  }
                  placeholder="Write a chatbot response..."
                  className={inputClass}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.messages.length >= 10}
            onClick={() => addArrayItem("messages", "")}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#e9e0d8] px-4 py-2.5 text-sm font-medium text-[#C66A35] transition hover:bg-[#fff5ef] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
            Add Message
          </button>
        </section>

        {/* Keywords */}
        <section className={sectionClass}>
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#382820]">
              <Tags size={19} className="text-[#C66A35]" />
              Keywords
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Words and phrases that help the chatbot identify this node.
              Maximum 30 keywords.
            </p>
          </div>

          <div className="space-y-3">
            {form.keywords.map((keyword, index) => (
              <div key={index} className="flex gap-2">
                <input
                  value={keyword}
                  onChange={(event) =>
                    updateArrayItem("keywords", index, event.target.value)
                  }
                  placeholder="Enter a keyword or phrase"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => removeArrayItem("keywords", index)}
                  className="shrink-0 rounded-xl border border-[#e9e0d8] px-3 text-stone-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.keywords.length >= 30}
            onClick={() => addArrayItem("keywords", "")}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#e9e0d8] px-4 py-2.5 text-sm font-medium text-[#C66A35] transition hover:bg-[#fff5ef] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
            Add Keyword
          </button>
        </section>

        {/* Conversation Options */}
        <section className={sectionClass}>
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#382820]">
              <GitBranch size={19} className="text-[#C66A35]" />
              Conversation Options
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Add buttons visitors can select to move to another conversation
              node.
            </p>
          </div>

          {isLoadingNodes ? (
            <p className="text-sm text-stone-500">
              Loading available conversation nodes...
            </p>
          ) : (
            <div className="space-y-4">
              {form.options.map((option, index) => (
                <div
                  key={index}
                  className="grid gap-3 rounded-xl border border-[#eee6df] bg-[#fdfbf9] p-4 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <div>
                    <label className={labelClass}>Button Label</label>
                    <input
                      value={option.label}
                      onChange={(event) =>
                        updateOption(index, "label", event.target.value)
                      }
                      placeholder="Example: Start a project"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Destination Node</label>
                    <select
                      value={option.nextNode}
                      onChange={(event) =>
                        updateOption(index, "nextNode", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="">Select a node</option>

                      {availableNodes
                        .filter((node) => node.key !== form.key.trim())
                        .map((node) => (
                          <option key={node._id} value={node.key}>
                            {node.key} ({node.status})
                          </option>
                        ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeArrayItem("options", index)}
                    className="mt-7 h-11 rounded-xl border border-[#e9e0d8] px-3 text-stone-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            disabled={form.options.length >= 10 || isLoadingNodes}
            onClick={() => addArrayItem("options", { label: "", nextNode: "" })}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#e9e0d8] px-4 py-2.5 text-sm font-medium text-[#C66A35] transition hover:bg-[#fff5ef] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
            Add Option
          </button>
        </section>

        {/* External Links */}
        <section className={sectionClass}>
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#382820]">
              <LinkIcon size={19} className="text-[#C66A35]" />
              External Links
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Add external URLs if this node needs to direct visitors to another
              website or resource. This section is optional.
            </p>
          </div>

          {form.links.length === 0 && (
            <p className="rounded-xl border border-dashed border-[#e9e0d8] bg-[#fdfbf9] p-5 text-center text-sm text-stone-500">
              No external links added.
            </p>
          )}

          <div className="space-y-4">
            {form.links.map((link, index) => (
              <div
                key={index}
                className="grid gap-3 rounded-xl border border-[#eee6df] bg-[#fdfbf9] p-4 sm:grid-cols-3"
              >
                <div>
                  <label className={labelClass}>Link Label</label>
                  <input
                    value={link.label}
                    onChange={(event) =>
                      updateLink(index, "label", event.target.value)
                    }
                    placeholder="Open contact page"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>URL</label>
                  <input
                    type="url"
                    value={link.url}
                    onChange={(event) =>
                      updateLink(index, "url", event.target.value)
                    }
                    placeholder="https://example.com"
                    className={inputClass}
                  />
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label className={labelClass}>Link Type</label>
                    <select
                      value={link.type}
                      onChange={(event) =>
                        updateLink(index, "type", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="external">External</option>
                      <option value="internal">Internal</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeArrayItem("links", index)}
                    className="mb-0.5 rounded-xl border border-[#e9e0d8] p-3 text-stone-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.links.length >= 10}
            onClick={() =>
              addArrayItem("links", {
                label: "",
                url: "",
                type: "external",
              })
            }
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#e9e0d8] px-4 py-2.5 text-sm font-medium text-[#C66A35] transition hover:bg-[#fff5ef] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
            Add Link
          </button>
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#e9e0d8] pt-6 sm:flex-row">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => router.push("/dashboard/chatbot/nodes")}
            className="rounded-xl border border-[#e9e0d8] px-5 py-3 text-sm font-medium text-stone-600 transition hover:bg-white disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSaving || isLoadingNodes}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C66A35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A95427] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Creating Node...
              </>
            ) : (
              <>
                <Save size={17} />
                Create Node
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
