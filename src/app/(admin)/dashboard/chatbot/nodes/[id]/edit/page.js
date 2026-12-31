"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import {
  LuArrowLeft,
  LuSave,
  LuPlus,
  LuTrash2,
  LuMessageSquare,
  LuTag,
  LuGitBranch,
  LuLink,
  LuSettings2,
  LuLoaderCircle,
} from "react-icons/lu";

import {
  getChatbotNodeById,
  getAllChatbotNodes,
  updateChatbotNode,
} from "@/features/chatbot/services/chatbotService";

const emptyForm = {
  key: "",
  category: "",
  messages: [""],
  keywords: [],
  options: [],
  links: [],
  status: "draft",
  displayOrder: 0,
};

const inputClass =
  "w-full rounded-xl border border-[#382820]/15 bg-white px-4 py-3 text-sm text-[#382820] outline-none transition placeholder:text-[#382820]/30 focus:border-[#C66A35] focus:ring-2 focus:ring-[#C66A35]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#382820]";

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="rounded-xl bg-[#C66A35]/10 p-2.5 text-[#C66A35]">
        <Icon size={19} />
      </div>

      <div>
        <h2 className="font-semibold text-[#382820]">{title}</h2>
        <p className="mt-1 text-xs text-[#382820]/50">{description}</p>
      </div>
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-[#382820]/45">{hint}</p>}
    </div>
  );
}

export default function EditChatbotNodePage() {
  const params = useParams();
  const router = useRouter();
  const nodeId = params.id;

  const [form, setForm] = useState(emptyForm);
  const [availableNodes, setAvailableNodes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [node, nodes] = await Promise.all([
          getChatbotNodeById(nodeId),
          getAllChatbotNodes(),
        ]);

        if (ignore) return;

        setForm({
          key: node.key || "",
          category: node.category || "",
          messages:
            Array.isArray(node.messages) && node.messages.length
              ? node.messages
              : [""],
          keywords: node.keywords || [],
          options: node.options || [],
          links: node.links || [],
          status: node.status || "draft",
          displayOrder: node.displayOrder ?? 0,
        });

        setAvailableNodes(nodes || []);
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load chatbot node.");
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    if (nodeId) loadData();

    return () => {
      ignore = true;
    };
  }, [nodeId]);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateArrayItem = (field, index, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: previous[field].map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    }));
  };

  const addArrayItem = (field, value, maximum) => {
    if (form[field].length >= maximum) return;

    updateField(field, [...form[field], value]);
  };

  const removeArrayItem = (field, index) => {
    updateField(
      field,
      form[field].filter((_, itemIndex) => itemIndex !== index),
    );
  };

  const updateObjectItem = (field, index, property, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: previous[field].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [property]: value } : item,
      ),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSaving) return;

    const payload = {
      ...form,
      key: form.key.trim().toLowerCase(),
      category: form.category.trim(),
      messages: form.messages.map((message) => message.trim()),
      keywords: form.keywords.map((keyword) => keyword.trim()),
      options: form.options.map((option) => ({
        label: option.label.trim(),
        nextNode: option.nextNode.trim(),
      })),
      links: form.links.map((link) => ({
        label: link.label.trim(),
        url: link.url.trim(),
        type: link.type?.trim() || "internal",
      })),
      displayOrder: Number(form.displayOrder),
    };

    if (
      !payload.key ||
      !payload.category ||
      payload.messages.length === 0 ||
      payload.messages.some((message) => !message)
    ) {
      setError(
        "Please complete the required fields and provide at least one non-empty message.",
      );
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await updateChatbotNode(nodeId, payload);

      await Swal.fire({
        icon: "success",
        title: "Node Updated",
        text: "Your chatbot node has been updated successfully.",
        timer: 1800,
        timerProgressBar: true,
        showConfirmButton: false,
        background: "#FDFBF9",
        color: "#382820",
      });

      router.push("/dashboard/chatbot/nodes");
    } catch (err) {
      const message = err.message || "Unable to update chatbot node.";

      setError(message);

      await Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: message,
        confirmButtonText: "Understood",
        confirmButtonColor: "#C66A35",
        background: "#FDFBF9",
        color: "#382820",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3">
        <LuLoaderCircle size={30} className="animate-spin text-[#C66A35]" />
        <p className="text-sm text-[#382820]/55">Loading chatbot node...</p>
      </div>
    );
  }

  if (error && !form.key) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8">
        <h2 className="font-semibold text-[#382820]">Unable to load node</h2>
        <p className="mt-2 text-sm text-red-600">{error}</p>

        <Link
          href="/dashboard/chatbot/nodes"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C66A35]"
        >
          <LuArrowLeft size={16} />
          Back to nodes
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-12">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/dashboard/chatbot/nodes"
            className="mb-3 inline-flex items-center gap-2 text-sm text-[#382820]/55 transition hover:text-[#C66A35]"
          >
            <LuArrowLeft size={16} />
            Back to conversation nodes
          </Link>

          <h1 className="text-2xl font-bold text-[#382820]">
            Edit Conversation Node
          </h1>

          <p className="mt-1 text-sm text-[#382820]/55">
            Update the content and conversation flow of this chatbot node.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
            form.status === "published"
              ? "bg-green-100 text-green-700"
              : form.status === "archived"
                ? "bg-stone-100 text-stone-600"
                : "bg-orange-100 text-orange-700"
          }`}
        >
          {form.status}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className="rounded-2xl border border-[#382820]/10 bg-white p-5 sm:p-7">
          <SectionHeader
            icon={LuSettings2}
            title="Basic Information"
            description="Define the identity and organisation of this conversation node."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Node Key"
              hint="Unique slug, for example: web-development"
            >
              <input
                className={inputClass}
                value={form.key}
                maxLength={100}
                onChange={(event) => updateField("key", event.target.value)}
                required
              />
            </Field>

            <Field label="Category">
              <input
                className={inputClass}
                value={form.category}
                maxLength={100}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
                required
              />
            </Field>

            <Field label="Status">
              <select
                className={inputClass}
                value={form.status}
                onChange={(event) => updateField("status", event.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </Field>

            <Field label="Display Order">
              <input
                type="number"
                min="0"
                step="1"
                className={inputClass}
                value={form.displayOrder}
                onChange={(event) =>
                  updateField("displayOrder", event.target.value)
                }
              />
            </Field>
          </div>
        </section>

        {/* Messages */}
        <section className="rounded-2xl border border-[#382820]/10 bg-white p-5 sm:p-7">
          <SectionHeader
            icon={LuMessageSquare}
            title="Bot Messages"
            description="The responses displayed to visitors. Add between 1 and 10 messages."
          />

          <div className="space-y-3">
            {form.messages.map((message, index) => (
              <div key={index} className="flex gap-2">
                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder={`Bot message ${index + 1}`}
                  value={message}
                  onChange={(event) =>
                    updateArrayItem("messages", index, event.target.value)
                  }
                />

                <button
                  type="button"
                  disabled={form.messages.length <= 1}
                  onClick={() => removeArrayItem("messages", index)}
                  className="self-start rounded-xl border border-red-100 p-3 text-red-500 transition hover:bg-red-50 disabled:opacity-30"
                  aria-label="Remove message"
                >
                  <LuTrash2 size={17} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.messages.length >= 10}
            onClick={() => addArrayItem("messages", "", 10)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C66A35] disabled:opacity-40"
          >
            <LuPlus size={16} />
            Add message
          </button>
        </section>

        {/* Keywords */}
        <section className="rounded-2xl border border-[#382820]/10 bg-white p-5 sm:p-7">
          <SectionHeader
            icon={LuTag}
            title="Keywords"
            description="Words or phrases used to match visitor messages to this node. Maximum 30."
          />

          <div className="space-y-3">
            {form.keywords.map((keyword, index) => (
              <div key={index} className="flex gap-2">
                <input
                  className={inputClass}
                  value={keyword}
                  maxLength={100}
                  placeholder="Enter keyword"
                  onChange={(event) =>
                    updateArrayItem("keywords", index, event.target.value)
                  }
                />

                <button
                  type="button"
                  onClick={() => removeArrayItem("keywords", index)}
                  className="rounded-xl border border-red-100 px-3 text-red-500 hover:bg-red-50"
                  aria-label="Remove keyword"
                >
                  <LuTrash2 size={17} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.keywords.length >= 30}
            onClick={() => addArrayItem("keywords", "", 30)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C66A35] disabled:opacity-40"
          >
            <LuPlus size={16} />
            Add keyword
          </button>
        </section>

        {/* Conversation options */}
        <section className="rounded-2xl border border-[#382820]/10 bg-white p-5 sm:p-7">
          <SectionHeader
            icon={LuGitBranch}
            title="Conversation Options"
            description="Quick replies that direct visitors to another chatbot node. Maximum 10."
          />

          <div className="space-y-4">
            {form.options.map((option, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#382820]/10 bg-[#FDFBF9] p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#382820]/50">
                    OPTION {index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeArrayItem("options", index)}
                    className="text-red-500 hover:text-red-700"
                    aria-label="Remove option"
                  >
                    <LuTrash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Button Label">
                    <input
                      className={inputClass}
                      maxLength={100}
                      value={option.label}
                      placeholder="Explore my services"
                      onChange={(event) =>
                        updateObjectItem(
                          "options",
                          index,
                          "label",
                          event.target.value,
                        )
                      }
                    />
                  </Field>

                  <Field label="Next Node">
                    <select
                      className={inputClass}
                      value={option.nextNode}
                      onChange={(event) =>
                        updateObjectItem(
                          "options",
                          index,
                          "nextNode",
                          event.target.value,
                        )
                      }
                    >
                      <option value="">Select destination node</option>

                      {availableNodes
                        .filter((node) => node._id !== nodeId)
                        .map((node) => (
                          <option key={node._id} value={node.key}>
                            {node.key} ({node.status})
                          </option>
                        ))}
                    </select>
                  </Field>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.options.length >= 10}
            onClick={() =>
              addArrayItem("options", { label: "", nextNode: "" }, 10)
            }
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C66A35] disabled:opacity-40"
          >
            <LuPlus size={16} />
            Add conversation option
          </button>
        </section>

        {/* Links */}
        <section className="rounded-2xl border border-[#382820]/10 bg-white p-5 sm:p-7">
          <SectionHeader
            icon={LuLink}
            title="External Links"
            description="Add website links or other resources visitors can open. Maximum 10."
          />

          <div className="space-y-4">
            {form.links.map((link, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#382820]/10 bg-[#FDFBF9] p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#382820]/50">
                    LINK {index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeArrayItem("links", index)}
                    className="text-red-500 hover:text-red-700"
                    aria-label="Remove link"
                  >
                    <LuTrash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Link Label">
                    <input
                      className={inputClass}
                      maxLength={100}
                      value={link.label}
                      placeholder="Visit portfolio"
                      onChange={(event) =>
                        updateObjectItem(
                          "links",
                          index,
                          "label",
                          event.target.value,
                        )
                      }
                    />
                  </Field>

                  <Field label="Link Type">
                    <input
                      className={inputClass}
                      value={link.type || ""}
                      placeholder="internal"
                      onChange={(event) =>
                        updateObjectItem(
                          "links",
                          index,
                          "type",
                          event.target.value,
                        )
                      }
                    />
                  </Field>

                  <div className="md:col-span-2">
                    <Field label="URL">
                      <input
                        type="url"
                        className={inputClass}
                        value={link.url}
                        placeholder="https://example.com"
                        onChange={(event) =>
                          updateObjectItem(
                            "links",
                            index,
                            "url",
                            event.target.value,
                          )
                        }
                      />
                    </Field>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={form.links.length >= 10}
            onClick={() =>
              addArrayItem(
                "links",
                { label: "", url: "", type: "internal" },
                10,
              )
            }
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C66A35] disabled:opacity-40"
          >
            <LuPlus size={16} />
            Add link
          </button>
        </section>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#382820]/10 pt-5 sm:flex-row sm:justify-end">
          <Link
            href="/dashboard/chatbot/nodes"
            className="rounded-xl border border-[#382820]/15 px-5 py-3 text-center text-sm font-semibold text-[#382820]/70 transition hover:bg-[#382820]/5"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C66A35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#AD5728] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <LuLoaderCircle size={17} className="animate-spin" />
                Saving Changes...
              </>
            ) : (
              <>
                <LuSave size={17} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
