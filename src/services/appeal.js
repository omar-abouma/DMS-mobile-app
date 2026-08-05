// src/services/appeal.js - FIXED

import { get, post } from './fetchClient';

export const appealService = {
  getList: async (status = null) => {
    let url = '/appeal/list/';
    if (status) url += `?status=${status}`;
    return await get(url);
  },

  getDetail: async (appealId) => {
    return await get(`/appeal/${appealId}/`);
  },

  // ✅ FIXED - Remove headers object entirely
  submit: async (formData) => {
    // IMPORTANT: Pass NO headers - let fetchClient handle everything
    return await post('/appeal/submit/', formData);
  },

  // ✅ FIXED - Remove headers object entirely
  uploadEvidence: async (appealId, evidence) => {
    const formData = new FormData();
    formData.append('evidence', {
      uri: evidence.uri,
      type: evidence.type || 'image/jpeg',
      name: evidence.fileName || 'evidence.jpg',
    });
    return await post(`/appeal/${appealId}/evidence/`, formData);
  },

  cancel: async (appealId) => {
    return await post(`/appeal/${appealId}/cancel/`);
  },

  submitExcuse: async (data) => {
    const formData = new FormData();
    formData.append('appeal_type', 'excuse_request');
    formData.append('written_reason', data.reason);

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