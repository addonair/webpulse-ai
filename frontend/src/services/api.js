import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

// Sites
export const getSites = () => api.get('/sites').then((r) => r.data);
export const addSite = (data) => api.post('/sites', data).then((r) => r.data);
export const deleteSite = (id) => api.delete(`/sites/${id}`).then((r) => r.data);

// Test Runs
export const runTest = (siteId) => api.post(`/run/${siteId}`).then((r) => r.data);
export const getResults = (params) => api.get('/results', { params }).then((r) => r.data);
export const getRunResults = (runId) => api.get(`/results/${runId}`).then((r) => r.data);
