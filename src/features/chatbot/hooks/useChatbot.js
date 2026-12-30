"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAllChatbotNodes,
  createChatbotNode,
  updateChatbotNode,
  deleteChatbotNode,
} from "../services/chatbotService";

const useChatbot = () => {
  const [nodes, setNodes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchNodes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getAllChatbotNodes();

      setNodes(data || []);
      return true;
    } catch (err) {
      setError(err.message || "Unable to load chatbot nodes.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial data fetch
  useEffect(() => {
    let ignore = false;

    const loadNodes = async () => {
      try {
        const data = await getAllChatbotNodes();

        if (!ignore) {
          setNodes(data || []);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load chatbot nodes.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadNodes();

    return () => {
      ignore = true;
    };
  }, []);

  const createNode = async (nodeData) => {
    try {
      setIsSaving(true);
      setError(null);

      await createChatbotNode(nodeData);
      return await fetchNodes();
    } catch (err) {
      setError(err.message || "Unable to create chatbot node.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const updateNode = async (id, nodeData) => {
    try {
      setIsSaving(true);
      setError(null);

      await updateChatbotNode(id, nodeData);
      return await fetchNodes();
    } catch (err) {
      setError(err.message || "Unable to update chatbot node.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };


const deleteNode = async (id) => {
  try {
    setIsSaving(true);
    setError(null);

    await deleteChatbotNode(id);

    // Refresh the list after successful deletion.
    await fetchNodes();

    return {
      success: true,
    };
  } catch (err) {
    const message = err.message || "Unable to delete chatbot node.";

    setError(message);

    return {
      success: false,
      message,
      status: err.status,
    };
  } finally {
    setIsSaving(false);
  }
};


  return {
    nodes,
    isLoading,
    isSaving,
    error,
    fetchNodes,
    createNode,
    updateNode,
    deleteNode,
  };
};

export default useChatbot;
