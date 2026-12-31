import apiRequest from "@/lib/api";

export const getRecentEnquiries = async (limit = 5) => {
  const response = await apiRequest(`/enquiries?limit=${limit}`, {
    method: "GET",
    cache: "no-store",
  });

  return response.data.enquiries;
};
