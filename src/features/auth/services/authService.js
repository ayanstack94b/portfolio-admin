import apiRequest from "@/lib/api";

export const loginAdmin = async (credentials) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
};

export const getCurrentAdmin = async () => {
  return apiRequest("/auth/me", {
    method: "GET",
  });
};

export const logoutAdmin = async () => {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
};
