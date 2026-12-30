import apiRequest from "@/lib/api";

// Fetch chatbot configuration
export const getChatbotConfig = async () => {
  const response = await apiRequest("/chatbot-config");

  return response.data.config;
};

// Update chatbot configuration
export const updateChatbotConfig = async (configData) => {
  const response = await apiRequest("/chatbot-config/admin", {
    method: "PATCH",
    body: JSON.stringify(configData),
  });

  return response.data.config;
};
