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

  // Fetch all chatbot nodes
  const fetchNodes = useCallback(async () => {
    try {
      const data = await getAllChatbotNodes();

      setNodes(data || []);
      setError(null);
    } catch (err) {
      setError(err.message || "Unable to load chatbot nodes.");
    } finally {
      setIsLoading(false);
    }
  }, []);

useEffect(() => {
  let ignore = false;

  getAllChatbotNodes()
    .then((data) => {
      if (!ignore) {
        setNodes(data || []);
        setError(null);
      }
    })
    .catch((err) => {
      if (!ignore) {
        setError(err.message || "Unable to load chatbot nodes.");
      }
    })
    .finally(() => {
      if (!ignore) {
        setIsLoading(false);
      }
    });

  return () => {
    ignore = true;
  };
}, []);

  // Create a chatbot node
  const createNode = async (nodeData) => {
    try {
      setIsSaving(true);
      setError(null);

      await createChatbotNode(nodeData);
      await fetchNodes();

      return true;
    } catch (err) {
      setError(err.message || "Unable to create chatbot node.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Update a chatbot node
  const updateNode = async (id, nodeData) => {
    try {
      setIsSaving(true);
      setError(null);

      await updateChatbotNode(id, nodeData);
      await fetchNodes();

      return true;
    } catch (err) {
      setError(err.message || "Unable to update chatbot node.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Delete a chatbot node
  const deleteNode = async (id) => {
    try {
      setIsSaving(true);
      setError(null);

      await deleteChatbotNode(id);
      await fetchNodes();

      return true;
    } catch (err) {
      setError(err.message || "Unable to delete chatbot node.");
      return false;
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
