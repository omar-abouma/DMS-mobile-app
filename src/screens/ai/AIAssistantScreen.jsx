// src/screens/ai/AIAssistantScreen.jsx

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { aiService } from '../../services/ai';
import { styles } from './AIAssistantScreen.style';
import { colors } from '../../config/colors';

const AIAssistantScreen = ({ navigation, route }) => {
  const { t, language, toggleLanguage } = useLanguage();
  
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);
  const inputRef = useRef(null);
  
  const presetQuestion = route?.params?.presetQuestion;

  // Load welcome message on mount
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage = {
        id: 'welcome',
        text: language === 'en' 
          ? 'Hello! I am DMS Assistant. How can I help you today?'
          : 'Jambo! Mimi ni Msaidizi wa DMS. Ninaweza kukusaidia vipi leo?',
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      setMessages([welcomeMessage]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]); // Only depend on language, not messages.length

  // Scroll to bottom when messages change
  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  // Send preset question if provided
  useEffect(() => {
    if (presetQuestion) {
      const timer = setTimeout(() => {
        sendMessage(presetQuestion);
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetQuestion]); // Only depend on presetQuestion

  const sendMessage = useCallback(async (text) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    setIsLoading(true);

    try {
      console.log('Sending to AI:', { message: messageText, language });
      
      const response = await aiService.sendMessage(messageText, language);
      
      console.log('AI Response:', response);
      
      // Add AI response
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: response.success ? response.response : response.response,
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, aiMessage]);
      
    } catch (error) {
      console.error('Send message error:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: language === 'en'
          ? 'Sorry, I encountered an error. Please try again later.'
          : 'Samahani, nimekumbana na hitilafu. Tafadhali jaribu tena baadaye.',
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  }, [language, inputText]); // Added dependencies

  const handleSend = useCallback(() => {
    if (inputText.trim() && !isLoading) {
      sendMessage(inputText.trim());
    }
  }, [inputText, isLoading, sendMessage]);

  const handleSuggestion = useCallback((suggestionText) => {
    sendMessage(suggestionText);
  }, [sendMessage]);

  const handleClearHistory = useCallback(() => {
    Alert.alert(
      t('clear_history') || 'Clear History',
      t('clear_history_confirm') || 'Are you sure you want to clear chat history?',
      [
        { text: t('cancel') || 'Cancel', style: 'cancel' },
        {
          text: t('clear') || 'Clear',
          style: 'destructive',
          onPress: async () => {
            const welcomeMessage = {
              id: 'welcome',
              text: language === 'en' 
                ? 'Hello! I am DMS Assistant. How can I help you today?'
                : 'Jambo! Mimi ni Msaidizi wa DMS. Ninaweza kukusaidia vipi leo?',
              sender: 'ai',
              timestamp: new Date().toISOString(),
            };
            setMessages([welcomeMessage]);
            Alert.alert(t('success') || 'Success', t('history_cleared') || 'Chat history cleared successfully');
          },
        },
      ]
    );
  }, [t, language]);

  // Suggested questions based on language
  const suggestedQuestions = [
    { text: language === 'en' ? 'How do I register?' : 'Ninawezaje kujisajili?' },
    { text: language === 'en' ? 'How to pay my levy?' : 'Jinsi ya kulipa tozo yangu?' },
    { text: language === 'en' ? 'How to declare sales?' : 'Jinsi ya kutangaza mauzo?' },
    { text: language === 'en' ? 'How to get my ID card?' : 'Jinsi ya kupata kitambulisho changu?' },
    { text: language === 'en' ? 'I forgot my PIN' : 'Nimesahau namba siri yangu' },
    { text: language === 'en' ? 'How to submit an appeal?' : 'Jinsi ya kuwasilisha rufaa?' },
  ];

  const renderMessage = useCallback(({ item }) => {
    const isUser = item.sender === 'user';
    
    return (
      <View style={[styles.messageRow, isUser ? styles.userRow : styles.aiRow]}>
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble]}>
          {!isUser && (
            <View style={styles.aiAvatar}>
              <Icon name="robot" size={18} color="#FFFFFF" />
            </View>
          )}
          <Text style={[styles.messageText, isUser ? styles.userText : styles.aiText]}>
            {item.text}
          </Text>
        </View>
        <Text style={styles.timeText}>
          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    );
  }, []);

  const renderTypingIndicator = useCallback(() => {
    if (!isTyping) return null;
    
    return (
      <View style={[styles.messageRow, styles.aiRow]}>
        <View style={[styles.messageBubble, styles.aiBubble, styles.typingBubble]}>
          <View style={styles.aiAvatar}>
            <Icon name="robot" size={18} color="#FFFFFF" />
          </View>
          <View style={styles.typingContainer}>
            <View style={styles.typingDot} />
            <View style={[styles.typingDot, styles.typingDotDelay]} />
            <View style={[styles.typingDot, styles.typingDotDelay2]} />
          </View>
        </View>
      </View>
    );
  }, [isTyping]);

  const renderEmpty = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Icon name="robot-happy" size={60} color={colors.primary} />
      <Text style={styles.emptyTitle}>{t('ai_welcome') || 'Welcome to DMS AI Assistant!'}</Text>
      <Text style={styles.emptyText}>
        {t('ai_description') || 'I can help you with levy payments, declarations, ID cards, and more.'}
      </Text>
    </View>
  ), [t]);

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.innerContainer}>
            {/* Header with Language Toggle */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Icon name="arrow-left" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <View style={styles.headerTitleContainer}>
                <Icon name="robot" size={24} color="#FFFFFF" />
                <Text style={styles.headerTitle}>{t('ai_assistant') || 'AI Assistant'}</Text>
              </View>
              <View style={styles.headerRight}>
                <TouchableOpacity onPress={toggleLanguage} style={styles.languageButton}>
                  <Text style={styles.languageText}>{language === 'en' ? 'SW' : 'EN'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleClearHistory} style={styles.clearButton}>
                  <Icon name="delete-outline" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Suggested Questions */}
            {messages.length <= 2 && (
              <View style={styles.suggestionsContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {suggestedQuestions.map((q, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.suggestionChip}
                      onPress={() => handleSuggestion(q.text)}
                    >
                      <Text style={styles.suggestionText}>{q.text}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Messages */}
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={keyExtractor}
              contentContainerStyle={styles.messagesContainer}
              ListEmptyComponent={renderEmpty}
              ListFooterComponent={renderTypingIndicator}
              showsVerticalScrollIndicator={false}
              onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
            />

            {/* Input Area */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <TextInput
                  ref={inputRef}
                  style={styles.input}
                  placeholder={t('ask_ai_assistant') || 'Ask AI Assistant...'}
                  placeholderTextColor="#9E9E9E"
                  value={inputText}
                  onChangeText={setInputText}
                  multiline
                  maxLength={500}
                  returnKeyType="send"
                  onSubmitEditing={handleSend}
                />
                <TouchableOpacity
                  style={[styles.sendButton, (!inputText.trim() || isLoading) && styles.sendButtonDisabled]}
                  onPress={handleSend}
                  disabled={!inputText.trim() || isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Icon name="send" size={20} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AIAssistantScreen;