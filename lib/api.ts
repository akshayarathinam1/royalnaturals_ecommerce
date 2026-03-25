import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the auth token to every request
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const sendOTP = async (data: { email: string }) => {
  const response = await api.post('/auth/send-otp', data);
  return response.data;
};

export const verifyOTP = async (data: { email: string; otp_code: string }) => {
  const response = await api.post('/auth/verify-otp', data);
  return response.data;
};

// Phone Auth APIs
export const sendPhoneOTP = async (data: { phone: string }) => {
  const response = await api.post('/auth/send-otp', { phoneNumber: data.phone });
  return response.data;
};

export const verifyPhoneOTP = async (data: { phone: string; otp_code: string }) => {
  const response = await api.post('/auth/verify-otp', { phoneNumber: data.phone, otp_code: data.otp_code });
  return response.data;
};

// Exchange Firebase idToken for app JWT
export const verifyFirebaseToken = async (idToken: string) => {
  const response = await api.post('/auth/firebase-verify', { idToken });
  return response.data;
};

import { products } from './utils';
// Product APIs
export const getProducts = async () => {
  // const response = await api.get('/products');
  // return response.data;
  return products;
};

export const getProductById = async (id: string) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get('/products/categories');
  return response.data;
};

// Order APIs
export const createOrder = async (orderData: any) => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get('/orders/myorders');
  return response.data;
};



export default api;
