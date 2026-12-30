"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getChatbotConfig,
  updateChatbotConfig,
} from "../services/chatbotConfigService";

const useChatbotConfig = () => {
  const [config, setConfig] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // Fetch configuration
  const fetchConfig = useCallback(async () => {
    try {
      const data = await getChatbotConfig();

      setConfig(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Unable to load chatbot settings.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    getChatbotConfig()
      .then((data) => {
        if (!ignore) {
          setConfig(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message || "Unable to load chatbot settings.");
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

  // Update configuration
  const saveConfig = async (configData) => {
    try {
      setIsSaving(true);
      setError(null);

      const updatedConfig = await updateChatbotConfig(configData);

      setConfig(updatedConfig);

      return true;
    } catch (err) {
      setError(err.message || "Unable to save chatbot settings.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    config,
    isLoading,
    isSaving,
    error,
    fetchConfig,
    saveConfig,
  };
};

export default useChatbotConfig;
