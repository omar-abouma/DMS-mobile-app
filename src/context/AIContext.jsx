// src/context/AIContext.jsx

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { aiService } from '../services/ai';
import { storage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  // Load saved messages on mount
  useEffect(() => {
    loadMessages();
    checkStatus();
  }, []);

  // Load messages from storage
  const loadMessages = async () => {
    try {
      const saved = await storage.get(STORAGE_KEYS.AI_MESSAGES);
      if (saved && saved.length > 0) {
        setMessages(saved);
      } else {
        // Add welcome message
        const welcomeMessage = {
          id: 'welcome',
          text: "Hello! I'm your DMS AI Assistant. How can I help you today?",
          sender: 'ai',
          timestamp: new Date().toISOString(),
        };
        setMessages([welcomeMessage]);
        await storage.set(STORAGE_KEYS.AI_MESSAGES, [welcomeMessage]);
      }
    } catch (error) {
      console.error('Load messages error:', error);
    }
  };

  // Save messages to storage
  const saveMessages = async (newMessages) => {
    try {
      await storage.set(STORAGE_KEYS.AI_MESSAGES, newMessages);
    } catch (error) {
      console.error('Save messages error:', error);
    }
  };

  // Check AI service status
  const checkStatus = async () => {
    const status = await aiService.getStatus();
    setIsOnline(status.status === 'online');
  };

  // Send message to AI
  const sendMessage = useCallback(async (message, context = 'general') => {
    if (!message || !message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: message.trim(),
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    await saveMessages(updatedMessages);

    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await aiService.sendMessage(message.trim(), context);

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: response.reply || response.message || "I'm sorry, I couldn't process that. Please try again.",
        sender: 'ai',
        timestamp: new Date().toISOString(),
        suggestions: response.suggestions || [],
      };

      const finalMessages = [...updatedMessages, aiMessage];
      setMessages(finalMessages);
      await saveMessages(finalMessages);
    } catch (error) {
      console.error('Send message error:', error);
      
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: isOnline 
          ? 'Sorry, I encountered an error. Please try again.'
          : 'Sorry, AI service is currently offline. Please check your connection and try again.',
        sender: 'ai',
        timestamp: new Date().toISOString(),
        isError: true,
      };
      
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
      await saveMessages(finalMessages);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  }, [messages, isOnline]);

  // Clear chat history
  const clearHistory = useCallback(async () => {
    try {
      await aiService.clearMemory();
      
      const welcomeMessage = {
        id: 'welcome',
        text: "Hello! I'm your DMS AI Assistant. How can I help you today?",
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      
      setMessages([welcomeMessage]);
      await storage.set(STORAGE_KEYS.AI_MESSAGES, [welcomeMessage]);
      
      return true;
    } catch (error) {
      console.error('Clear history error:', error);
      return false;
    }
  }, []);

  // Reset conversation (alias for clearHistory)
  const resetConversation = useCallback(async () => {
    return await clearHistory();
  }, [clearHistory]);

  return (
    <AIContext.Provider
      value={{
        messages,
        isLoading,
        isOnline,
        isTyping,
        sendMessage,
        clearHistory,
        resetConversation,
        checkStatus,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};