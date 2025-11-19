// src/pages/ActionQueue.js

import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Paper, List, ListItem, 
  ListItemText, Chip, CircularProgress, Divider, Grid,
  Snackbar, Alert 
} from '@mui/material';
// [সংশোধন] CheckCircleOutline আইকন যোগ করা হয়েছে
import { PlayArrow, WarningAmber, CheckCircleOutline } from '@mui/icons-material';
import { simulateNormalTransaction, simulateHighRiskTransaction, logDecision } from '../api';
import InvestigationPanel from '../components/InvestigationPanel'; 

function ActionQueue() {
  const [queue, setQueue] = useState([]);
  const [loadingNormal, setLoadingNormal] = useState(false);
  const [loadingRisk, setLoadingRisk] = useState(false);
  const [log, setLog] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // --- WebSocket কানেকশন (অপরিবর্তিত) ---
  useEffect(() => {
    // const ws = new WebSocket('ws://127.0.0.1:8000/ws');
    const ws = new WebSocket('wss://backend-fraud.onrender.com/ws');
    ws.onopen = () => console.log('WebSocket Connected to AI Engine.');
    ws.onmessage = (event) => {
      try {
        const result = JSON.parse(event.data);
        if (result && result.request && result.response) {
          const logEntry = `[${result.response.transaction_id}] - Amount: $${result.request.amount.toFixed(2)} -> AI Action: ${result.response.auto_action} (Risk: ${result.response.risk_score}%)`;
          setLog(prevLog => [logEntry, ...prevLog]);

          if (result.response.auto_action === "HOLD_FOR_REVIEW") {
            setQueue(prevQueue => [result, ...prevQueue]);
            setAlertMessage(`High-Risk Transaction [${result.response.transaction_id}] held for review!`);
            setAlertOpen(true);
          }
        } else {
          console.error("Received invalid data from WebSocket:", result);
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };
    ws.onerror = (error) => console.error("WebSocket Error:", error);
    ws.onclose = () => console.log('WebSocket Disconnected.');
    return () => ws.close();
  }, []);
  // --- WebSocket কানেকশন শেষ ---

  // --- সিমুলেশন ও ডিসিশন ফাংশন (অপরিবর্তিত) ---
  const handleNormalSimulation = async () => {
    setLoadingNormal(true);
    await simulateNormalTransaction();
    setLoadingNormal(false);
  };
  const handleHighRiskSimulation = async () => {
    setLoadingRisk(true);
    await simulateHighRiskTransaction();
    setLoadingRisk(false);
  };
  const handleDecision = async (item, decision) => {
    const { transaction_id } = item.response;
    await logDecision(item, decision);
    const logEntry = `[${transaction_id}] -> Analyst Decision: ${decision}`;
    setLog(prevLog => [logEntry, ...prevLog]);
    setQueue(prevQueue => 
      prevQueue.filter(q => q.response.transaction_id !== transaction_id)
    );
    setSelectedTransaction(null);
  };
  // --- ফাংশন শেষ ---

  return (
    <Box>
      {/* উপরের সেকশন: সিমুলেটর (অপরিবর্তিত) */}
      <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)' }}>
        <Typography variant="h5" fontWeight="bold">Live Transaction Simulator</Typography>
        <Typography color="textSecondary" sx={{ mb: 2 }}>Test the AI Engine with different transaction types.</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" size="large" startIcon={loadingNormal ? <CircularProgress size={20} color="inherit" /> : <PlayArrow />} onClick={handleNormalSimulation} disabled={loadingNormal || loadingRisk} sx={{ backgroundColor: '#4F46E5', borderRadius: '8px', padding: '10px 20px' }}>
            {loadingNormal ? "Simulating..." : "Simulate Normal ($10 - $1k)"}
          </Button>
          <Button variant="contained" size="large" color="error" startIcon={loadingRisk ? <CircularProgress size={20} color="inherit" /> : <WarningAmber />} onClick={handleHighRiskSimulation} disabled={loadingNormal || loadingRisk} sx={{ borderRadius: '8px', padding: '10px 20px' }}>
            {loadingRisk ? "Simulating..." : "Simulate High-Risk ($5k+)"}
          </Button>
        </Box>
      </Paper>

      {/* === [সংশোধন] নিচের সেকশন: কিউ এবং লগ (আগের দুই-কলাম লেআউট) === */}
      <Grid container spacing={4} sx={{ mt: 0 }}>
        {/* কলাম ১: অ্যাকশন কিউ */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold">Action Queue ({queue.length})</Typography>
          <Typography color="textSecondary">Transactions held for manual review.</Typography>
          <Paper sx={{ mt: 2, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '400px', overflowY: 'auto' }}>
            <List sx={{ p: 0 }}>
              {queue.length === 0 ? (
                // === [সংশোধন] সুন্দর 'Empty State' যোগ করা হয়েছে ===
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  height: '390px', // কার্ডের উচ্চতার সাথে মিল রেখে
                  color: 'text.secondary',
                  p: 3,
                  textAlign: 'center'
                }}>
                  <CheckCircleOutline sx={{ fontSize: 60, color: 'success.light', mb: 2 }} />
                  <Typography variant="h6" fontWeight="medium">The queue is all clear!</Typography>
                  <Typography>No transactions are currently held for review.</Typography>
                </Box>
                // === 'Empty State' শেষ ===
              ) : (
                queue.map((item, index) => (
                  <ListItem key={index} divider sx={{ p: 2 }}>
                    <ListItemText 
                      primary={item.response.transaction_id}
                      secondary={`Amount: $${item.request.amount.toFixed(2)}`}
                    />
                    <Chip label={`Risk: ${item.response.risk_score}%`} color="error" variant="outlined" sx={{ mr: 2 }} />
                    <Button 
                      variant="contained" 
                      color="error" 
                      size="small"
                      onClick={() => setSelectedTransaction(item)}
                    >
                      Review
                    </Button>
                  </ListItem>
                ))
              )}
            </List>
          </Paper>
        </Grid>
        
        {/* কলাম ২: রিয়েল-টাইম লগ (অপরিবর্তিত, কালো বক্স) */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold">Real-time Log</Typography>
          <Typography color="textSecondary">All transactions processed by the AI.</Typography>
          <Paper sx={{ mt: 2, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '400px', overflowY: 'auto', p: 2, backgroundColor: '#1E1E1E', color: '#FFFFFF', fontFamily: 'monospace' }}>
            {log.length === 0 ? (
              <Typography sx={{ color: '#AAAAAA' }}>Waiting for simulation...</Typography>
            ) : (
              log.map((entry, index) => (
                <Typography key={index} sx={{ 
                  color: entry.includes("HOLD") ? '#FF6B6B' : (entry.includes("APPROVE") ? '#6BFF6B' : '#6BC6FF'),
                  mb: 1, 
                  fontSize: '0.9rem' 
                }}>
                  {entry}
                </Typography>
              ))
            )}
          </Paper>
        </Grid>
      </Grid>
      
      {/* প্যানেল এবং Snackbar (অপরিবর্তিত) */}
      <InvestigationPanel 
        selectedTransaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)} 
        onDecision={handleDecision}
      />
      <Snackbar
        open={alertOpen}
        autoHideDuration={6000}
        onClose={() => setAlertOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setAlertOpen(false)} severity="error" sx={{ width: '100%' }}>
          {alertMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ActionQueue;