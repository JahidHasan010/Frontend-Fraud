// src/api/index.js

import axios from 'axios';

const API = axios.create({
  // baseURL: 'http://127.0.0.1:8000',
  baseURL: 'https://backend-fraud.onrender.com',
});

// --- ফাংশন ১: নরমাল ট্রানজ্যাকশন ---
const generateNormalTransaction = () => {
  let transaction = {};
  for (let i = 1; i <= 28; i++) {
    transaction[`v${i}`] = Math.random() * 10 - 5;
  }
  transaction['amount'] = Math.random() * (1000 - 10) + 10;
  return transaction;
};

// --- ফাংশন ২: হাই-রিস্ক ট্রানজ্যাকশন ---
const generateHighRiskTransaction = () => {
  let transaction = {};
  transaction['v1'] = Math.random() * -5;
  transaction['v2'] = Math.random() * 5;
  transaction['v3'] = Math.random() * -5;
  transaction['v4'] = Math.random() * 5;
  transaction['v5'] = Math.random() * -5;
  transaction['v6'] = Math.random() * 5;
  transaction['v7'] = Math.random() * -5;
  transaction['v8'] = Math.random() * 5;
  transaction['v9'] = Math.random() * -5;
  transaction['v10'] = Math.random() * -10;
  transaction['v11'] = Math.random() * 5;
  transaction['v12'] = Math.random() * -10;
  transaction['v13'] = Math.random() * 5;
  transaction['v14'] = Math.random() * -10;
  transaction['v15'] = Math.random() * 5;
  transaction['v16'] = Math.random() * -5;
  transaction['v17'] = Math.random() * -15;
  for (let i = 18; i <= 28; i++) {
    transaction[`v${i}`] = Math.random() * 10 - 5;
  }
  transaction['amount'] = Math.random() * (20000 - 5000) + 5000;
  return transaction;
};


// --- API কলগুলো ---

export const simulateNormalTransaction = async () => {
  const mockData = generateNormalTransaction();
  try {
    const response = await API.post('/predict', mockData);
    return response.data; // WebSocket ব্রডকাস্ট করবে
  } catch (error) {
    console.error("Error calling API:", error);
    return null;
  }
};

export const simulateHighRiskTransaction = async () => {
  const mockData = generateHighRiskTransaction();
  try {
    const response = await API.post('/predict', mockData);
    return response.data; // WebSocket ব্রডকাস্ট করবে
  } catch (error)
    { console.error("Error calling API:", error);
    return null;
  }
};

// ফাংশন: অ্যানালিস্টের সিদ্ধান্ত লগ করা
export const logDecision = async (item, decision) => {
  const payload = {
    transaction: item.request,
    decision: decision,
    response: item.response,
  };
  try {
    const response = await API.post('/log_decision', payload);
    return response.data;
  } catch (error) {
    console.error("Error logging decision:", error);
    return null;
  }
};

// ফাংশন: মডেল রি-ট্রেইন ট্রিগার করা
export const retrainModel = async () => {
  try {
    const response = await API.post('/retrain_model');
    return response.data;
  } catch (error) {
    console.error("Error triggering retraining:", error);
    return null;
  }
};

// ফাংশন: অ্যানালিটিক্স রিপোর্ট ডাউনলোড করা
export const downloadAnalyticsReport = async () => {
  try {
    const response = await API.post(
      '/generate_report', 
      {},
      {
        responseType: 'blob',
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error downloading report:", error);
    return null;
  }
};