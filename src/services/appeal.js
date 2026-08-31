// src/services/appeal.js - UPDATED WITH BUSINESS SUPPORT

import { get, post } from './fetchClient';

export const appealService = {
  // Get all appeals
  getList: async (status = null, businessId = null) => {
    let url = '/appeal/list/';
    const params = [];
    if (status) params.push(`status=${status}`);
    if (businessId) params.push(`business_id=${businessId}`);
    if (params.length > 0) url += `?${params.join('&')}`;
    return await get(url);
  },

  // Get appeal details
  getDetail: async (appealId) => {
    return await get(`/appeal/${appealId}/`);
  },

  // Submit an appeal
  submit: async (formData) => {
    return await post('/appeal/submit/', formData);
  },

  // Upload evidence
  uploadEvidence: async (appealId, evidence) => {
    const formData = new FormData();
    formData.append('evidence', {
      uri: evidence.uri,
      type: evidence.type || 'image/jpeg',
      name: evidence.fileName || 'evidence.jpg',
    });
    return await post(`/appeal/${appealId}/evidence/`, formData);
  },

  // Cancel appeal
  cancel: async (appealId) => {
    return await post(`/appeal/${appealId}/cancel/`);
  },

  // ============================================
  // EXCUSE REQUEST - WITH BUSINESS SUPPORT
  // ============================================
  
  // Submit an excuse request for a specific business
  submitExcuse: async (data) => {
    const formData = new FormData();
    formData.append('appeal_type', 'excuse_request');
    formData.append('written_reason', data.reason);

    // NEW: Add business_id
    if (data.businessId) {
      formData.append('business_id', data.businessId);
    }

    if (data.evidence) {
      formData.append('evidence', {
        uri: data.evidence.uri,
        type: data.evidence.type || 'image/jpeg',
        name: data.evidence.fileName || 'evidence.jpg',
      });
    }

    if (data.affectedDays && data.affectedDays.length > 0) {
      formData.append('affected_days', JSON.stringify(data.affectedDays));
    }

    return await post('/appeal/submit/', formData);
  },
};

export default appealService;