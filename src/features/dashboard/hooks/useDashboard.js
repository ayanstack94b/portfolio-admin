"use client";

import { useEffect, useState } from "react";
import { getRecentEnquiries } from "../services/dashboardService";

export default function useDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchEnquiries = async () => {
      try {
        const data = await getRecentEnquiries(5);

        if (active) {
          setEnquiries(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load enquiries.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const initialTimeout = setTimeout(fetchEnquiries, 0);
    const interval = setInterval(fetchEnquiries, 30000);

    return () => {
      active = false;
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return { enquiries, loading, error };
}
