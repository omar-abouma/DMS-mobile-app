// src/hooks/useAI.js

import { useState } from 'react';
import { aiService } from '../services/ai';
import { useLanguage } from './useLanguage';

export const useAI = () => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text) => {
    setIsLoading(true);
    setIsTyping(true);
    
    try {
      const response = await aiService.sendMessage(text, language);
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
  };

  return {
    messages,
    isLoading,
    isTyping,
    sendMessage,
    clearHistory,
  };
};