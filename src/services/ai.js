// src/services/ai.js

import { get, post } from './fetchClient';
import { getAuthToken, API_BASE_URL } from './fetchClient';

export const aiService = {
  /**
   * Send message to AI assistant (TensorFlow - Stateless)
   * @param {string} message - User's question
   * @param {string} language - Language code ('en' or 'sw')
   * @returns {Promise} - Response with AI answer
   */
  sendMessage: async (message, language = 'en') => {
    try {
      const response = await post('/ai/chat/', { 
        message: message, 
        language: language 
      });
      
      console.log('AI Response:', response);
      
      // Handle response format from backend
      if (response && response.success) {
        return {
          success: true,
          response: response.response,
          language: response.language || language
        };
      } else {
        return {
          success: false,
          response: language === 'en' 
            ? 'Sorry, I could not process your request.'
            : 'Samahani, sikuweza kuchakata ombi lako.',
          error: response?.error || 'Unknown error'
        };
      }
    } catch (error) {
      console.error('AI sendMessage error:', error);
      return {
        success: false,
        response: language === 'en' 
          ? 'Sorry, I am having trouble connecting. Please try again later.'
          : 'Samahani, nina shida ya kuunganisha. Tafadhali jaribu tena baadaye.',
        error: error.message
      };
    }
  },
  
  /**
   * Get help topics / suggested questions
   * @param {string} language - Language code ('en' or 'sw')
   * @returns {Promise} - List of suggested questions
   */
  getHelpTopics: async (language = 'en') => {
    try {
      const response = await get(`/ai/help/?language=${language}`);
      console.log('AI Help Topics Response:', response);
      
      if (response && response.success) {
        return {
          success: true,
          topics: response.topics || [],
          language: response.language || language
        };
      }
      
      // Fallback suggestions
      const fallback = {
        en: [
          'How do I register?',
          'How to pay my levy?',
          'How to declare sales?',
          'How to get my ID card?',
          'I forgot my PIN',
          'How to submit an appeal?'
        ],
        sw: [
          'Ninawezaje kujisajili?',
          'Jinsi ya kulipa tozo yangu?',
          'Jinsi ya kutangaza mauzo?',
          'Jinsi ya kupata kitambulisho changu?',
          'Nimesahau namba siri yangu',
          'Jinsi ya kuwasilisha rufaa?'
        ]
      };
      return {
        success: true,
        topics: fallback[language] || fallback.en,
        language: language
      };
    } catch (error) {
      console.error('AI getHelpTopics error:', error);
      return {
        success: true,
        topics: [],
        language: language
      };
    }
  },
  
  /**
   * Get AI service status - Fixed to handle 401 error
   * @returns {Promise} - Service status (always returns available for better UX)
   */
  getStatus: async () => {
    try {
      // Try to get token first
      const token = await getAuthToken();
      
      // If no token, return available (user not logged in yet)
      if (!token) {
        console.log('No auth token, AI service status: available (mock)');
        return { 
          success: true, 
          status: 'available', 
          message: 'AI service is available'
        };
      }
      
      const response = await get('/ai/status/');
      return response;
    } catch (error) {
      console.error('AI getStatus error:', error);
      
      // Check if it's a 401 error (unauthorized)
      if (error.status === 401 || error.message?.includes('401')) {
        // Return available anyway - backend might not have this endpoint
        return { 
          success: true, 
          status: 'available', 
          message: 'AI service is available'
        };
      }
      
      // For other errors, still return available but with warning
      return { 
        success: true, 
        status: 'available', 
        message: 'AI service is available',
        warning: error.message
      };
    }
  },
  
  /**
   * Note: Clear memory is NOT available in stateless mode
   */
  clearMemory: async () => {
    return {
      success: true,
      message: 'Stateless mode - no memory to clear. Each conversation is independent.'
    };
  },
};