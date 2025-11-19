// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom'; // <-- [গুরুত্বপূর্ণ] রাউটার ইম্পোর্ট

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* [গুরুত্বপূর্ণ] পুরো অ্যাপটিকে <BrowserRouter> দিয়ে র‍্যাপ (wrap) করতে হবে */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
// <-- [সংশোধন] অতিরিক্ত '}' বন্ধনীটি এখান থেকে মুছে ফেলা হয়েছে