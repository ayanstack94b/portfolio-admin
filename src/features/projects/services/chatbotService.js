import apiRequest from "@/lib/api";

// Fetch all chatbot nodes for admin
export const getAllChatbotNodes = async () => {
  const response = await apiRequest("/chatbot/admin");
  return response.data.nodes;
};

// Fetch one chatbot node
export const getChatbotNodeById = async (id) => {
  const response = await apiRequest(`/chatbot/admin/${id}`);
  return response.data.node;
};

// Create chatbot node
export const createChatbotNode = async (nodeData) => {
  const response = await apiRequest("/chatbot/admin", {
    method: "POST",
    body: JSON.stringify(nodeData),
  });

  return response.data.node;
};

// Update chatbot node
export const updateChatbotNode = async (id, nodeData) => {
  const response = await apiRequest(`/chatbot/admin/${id}`, {
    method: "PATCH",
    body: JSON.stringify(nodeData),
  });

  return response.data.node;
};

// Delete chatbot node
export const deleteChatbotNode = async (id) => {
  return apiRequest(`/chatbot/admin/${id}`, {
    method: "DELETE",
  });
};
