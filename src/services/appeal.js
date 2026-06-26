// src/services/appeal.js

import { get, post } from './fetchClient';

export const appealService = {
  // Get all appeals for current trader
  getList: async () => {
    return await get('/appeal/list/');
  },
  
  // Get single appeal details
  getDetail: async (appealId) => {
    return await get(`/appeal/${appealId}/`);
  },
  
  // Submit new appeal with evidence
  submit: async (formData) => {
    return await post('/appeal/submit/', formData, {
      headers: { 'Content-Type': undefined },
    });
  },
  
  // Upload evidence for existing appeal
  uploadEvidence: async (appealId, evidence) => {
    const formData = new FormData();
    formData.append('evidence', evidence);
    
    return await post(`/appeal/${appealId}/evidence/`, formData, {
      headers: { 'Content-Type': undefined },
    });
  },
};