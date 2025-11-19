// src/components/Sidebar.js

import React from 'react';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import { PlaylistPlay, Analytics } from '@mui/icons-material'; // <-- [সংশোধন] PlaylistPlay আইকন ফেরত আনা হয়েছে
import { Link as RouterLink, useLocation } from 'react-router-dom';

import AppLogo from '../assets/starborn_finance_logo.png'; 

const drawerWidth = 260; 

function Sidebar() {
  const location = useLocation(); 
  const currentPath = location.pathname;

  return (
    <Box
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        height: '100vh',
        backgroundColor: '#111827',
        color: '#FFFFFF',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* === লোগো এবং নাম সেকশন === */}
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center', 
        height: '100px',
        textAlign: 'center' 
      }}>
        <Box 
          component="img" 
          src={AppLogo}
          alt="App Logo" 
          sx={{ height: 45, mb: 1.5 }} 
        />
        <Typography 
          variant="body1"
          fontWeight="bold" 
          lineHeight={1.2}
          color="rgba(255, 255, 255, 0.9)"
        >
          AI-Powered
        </Typography>
        <Typography 
          variant="body2" 
          lineHeight={1.2} 
          color="rgba(255, 255, 255, 0.7)"
        >
          Fraud Detection System
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* === [সংশোধন] মেন্যু লিস্ট === */}
      <List sx={{ p: 1 }}>
        
        {/* [সংশোধন] Action Queue লিঙ্ক (ফেরত আনা হয়েছে) */}
        <ListItem disablePadding>
          <ListItemButton 
            component={RouterLink}
            to="/" // ডিফল্ট রুট
            sx={{
              backgroundColor: currentPath === '/' ? 'rgba(79, 70, 229, 0.2)' : 'transparent',
              color: currentPath === '/' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
              borderRadius: '8px',
              '&:hover': { backgroundColor: 'rgba(79, 70, 229, 0.3)' }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}><PlaylistPlay /></ListItemIcon>
            <ListItemText primary="Action Queue" />
          </ListItemButton>
        </ListItem>
        
        {/* Analytics লিঙ্ক */}
        <ListItem disablePadding>
          <ListItemButton 
            component={RouterLink}
            to="/analytics" 
            sx={{
              backgroundColor: currentPath === '/analytics' ? 'rgba(79, 70, 229, 0.2)' : 'transparent',
              color: currentPath === '/analytics' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
              borderRadius: '8px',
              mt: 1, 
              '&:hover': { backgroundColor: 'rgba(79, 70, 229, 0.3)' }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}><Analytics /></ListItemIcon>
            <ListItemText primary="Analytics" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );
}

export default Sidebar;