// src/App.js

import 'reactflow/dist/style.css';
import React from 'react';
import { Box, CssBaseline } from '@mui/material';
import Sidebar from './components/Sidebar';
import { Routes, Route } from 'react-router-dom';

// [সংশোধন] দুটি পেইজই ইম্পোর্ট করা হচ্ছে
import ActionQueue from './pages/ActionQueue';
import Analytics from './pages/Analytics'; 

function App() {
  return (
    <Box sx={{ display: 'flex', backgroundColor: '#F7F9FC' }}>
      <CssBaseline /> 
      <Sidebar /> 
      
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          minHeight: '100vh',
          padding: 4
        }}
      >
        {/* === [সংশোধন] রাউটিং সেটআপ (দুটি রুটই আছে) === */}
        <Routes>
          <Route path="/" element={<ActionQueue />} /> {/* ডিফল্ট পেইজ */}
          <Route path="/analytics" element={<Analytics />} /> {/* অ্যানালিটিক্স পেইজ */}
        </Routes>

      </Box>
    </Box>
  );
}

export default App;