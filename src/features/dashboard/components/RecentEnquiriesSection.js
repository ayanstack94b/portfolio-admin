"use client";

import RecentEnquiries from "./RecentEnquiries";
import useDashboard from "../hooks/useDashboard";

export default function RecentEnquiriesSection() {
  const { enquiries, loading, error } = useDashboard();

  return (
    <div>
      {error && <p className="mb-3 text-sm text-red-700">{error}</p>}

      <RecentEnquiries enquiries={enquiries} />

      {loading && enquiries.length === 0 && (
        <p className="mt-2 text-xs text-[#382820]/50">Loading enquiries...</p>
      )}
    </div>
  );
}
