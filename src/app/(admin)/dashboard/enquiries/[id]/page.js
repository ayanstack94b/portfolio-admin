"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiMail,
  FiCalendar,
  FiUser,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";

import apiRequest from "@/lib/api";

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const statusStyles = {
  new: "bg-red-700 text-white",
  read: "bg-[#D9C8AD] text-[#8C5A42]",
  replied: "bg-green-900/10 text-green-800",
  archived: "bg-[#382820]/5 text-[#382820]/50",
};

export default function EnquiryDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchEnquiry = async () => {
      try {
        const response = await apiRequest("/enquiries?limit=100", {
          method: "GET",
          cache: "no-store",
        });

        const found = response.data.enquiries.find(
          (item) => item._id === params.id,
        );

        if (!found) {
          throw new Error("Enquiry not found.");
        }

        if (!active) return;

        setEnquiry(found);

        if (found.status === "new") {
          try {
            await apiRequest(`/enquiries/${params.id}/read`, {
              method: "PATCH",
            });

            if (active) {
              setEnquiry((current) =>
                current ? { ...current, status: "read" } : current,
              );
            }
          } catch {
            if (active) {
              setActionError("Could not update enquiry status.");
            }
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load enquiry.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (params.id) fetchEnquiry();

    return () => {
      active = false;
    };
  }, [params.id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this enquiry? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setActionError("");

      await apiRequest(`/enquiries/${params.id}`, {
        method: "DELETE",
      });

      router.push("/dashboard");
    } catch (err) {
      setActionError(err.message || "Unable to delete enquiry.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-[#382820]/60">
        Loading enquiry...
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="rounded-xl border border-[#382820]/10 bg-[#EEE4D5] p-8 text-center">
        <h2 className="font-semibold text-[#382820]">Unable to load enquiry</h2>

        <p className="mt-2 text-sm text-[#382820]/60">
          {error || "Enquiry not found."}
        </p>

        <Link
          href="/dashboard"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#C66A35]"
        >
          <FiArrowLeft /> Back to dashboard
        </Link>
      </div>
    );
  }

  const status = enquiry.status?.toLowerCase() || "new";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm text-[#8C5A42] hover:text-[#C66A35]"
          >
            <FiArrowLeft size={16} />
            Back to dashboard
          </Link>

          <h1 className="text-2xl font-semibold text-[#382820]">
            Enquiry Details
          </h1>

          <p className="mt-1 text-sm text-[#382820]/55">
            Review the message received from your portfolio website.
          </p>
        </div>

        <span
          className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            statusStyles[status] || "bg-[#382820]/5 text-[#382820]/60"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#382820]/10 bg-[#EEE4D5]">
        <div className="border-b border-[#382820]/10 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C66A35]/10 text-[#C66A35]">
              <FiUser size={22} />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-[#382820]">
                {enquiry.name}
              </h2>

              <a
                href={`mailto:${enquiry.email}`}
                className="mt-1 flex items-center gap-2 break-all text-sm text-[#C66A35] hover:underline"
              >
                <FiMail size={14} />
                {enquiry.email}
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#8C5A42]">
              Subject
            </p>

            <h3 className="text-base font-semibold text-[#382820]">
              {enquiry.subject || "General enquiry"}
            </h3>
          </div>

          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8C5A42]">
              <FiMessageSquare size={14} />
              Message
            </p>

            <div className="whitespace-pre-wrap rounded-xl border border-[#382820]/10 bg-[#F5EEE4] p-5 text-sm leading-7 text-[#382820]/80">
              {enquiry.message}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#382820]/10 pt-5 text-xs text-[#382820]/55">
            <FiCalendar size={15} />
            Received on {formatDate(enquiry.createdAt)}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#382820]/10 p-6 sm:px-8">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-lg border border-[#382820]/15 px-5 py-3 text-sm font-medium text-[#382820] transition hover:bg-[#382820]/5"
          >
            Back to dashboard
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-lg border border-red-700/20 bg-red-700/5 px-5 py-3 text-sm font-medium text-red-700 transition hover:bg-red-700/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiTrash2 size={16} />
            {deleting ? "Deleting..." : "Delete enquiry"}
          </button>
        </div>
      </div>

      {actionError && (
        <p className="text-sm text-red-700" role="alert">
          {actionError}
        </p>
      )}
    </div>
  );
}
