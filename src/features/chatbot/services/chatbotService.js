import apiRequest from "@/lib/api";

export const getAllChatbotNodes = async () => {
  const response = await apiRequest("/chatbot/admin");
  return response.data.nodes;
};

export const getChatbotNodeById = async (id) => {
  const response = await apiRequest(`/chatbot/admin/${id}`);
  return response.data.node;
};

export const createChatbotNode = async (nodeData) => {
  const response = await apiRequest("/chatbot/admin", {
    method: "POST",
    body: JSON.stringify(nodeData),
  });

  return response.data.node;
};

export const updateChatbotNode = async (id, nodeData) => {
  const response = await apiRequest(`/chatbot/admin/${id}`, {
    method: "PATCH",
    body: JSON.stringify(nodeData),
  });

  return response.data.node;
};

export const deleteChatbotNode = async (id) => {
  return apiRequest(`/chatbot/admin/${id}`, {
    method: "DELETE",
  });
};
