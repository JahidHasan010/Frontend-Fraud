// src/components/InvestigationPanel.js

import React, { memo, useEffect } from 'react'; 
import { 
  Box, Drawer, Typography, Button, Divider, Chip, Paper, Grid,
  List, ListItem, ListItemAvatar, Avatar, ListItemText 
} from '@mui/material';
import { 
  Close, CheckCircleOutline, Block, WarningAmber, 
  InfoOutlined, Person, Storefront, CreditCard 
} from '@mui/icons-material';

import ReactFlow, { 
  MiniMap, Controls, Background, Handle, Position,
  ReactFlowProvider, useReactFlow
} from 'reactflow';
import 'reactflow/dist/style.css'; 

// === কাস্টম নোড ডিজাইন (অপরিবর্তিত) ===
const nodeBaseStyle = {
  padding: '12px 18px', borderRadius: '10px', 
  boxShadow: '0 6px 16px rgba(0,0,0,0.1)', 
  border: '1px solid #E0E0E0', minWidth: 200, 
  textAlign: 'center', fontSize: '0.9rem',
};
const NodeHandle = ({ type, position }) => (
  <Handle type={type} position={position} style={{ background: '#555', width: '10px', height: '10px', borderRadius: '50%' }} />
);
// ১. ইউজার নোড
const UserNode = memo(({ data }) => (
  <Paper sx={{ ...nodeBaseStyle, backgroundColor: '#E3F2FD', border: '1px solid #90CAF9' }}>
    <NodeHandle type="target" position={Position.Top} />
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar sx={{ width: 40, height: 40, mb: 1, bgcolor: 'primary.dark' }}><Person /></Avatar>
      <Typography variant="body2" color="textSecondary">{data.title}</Typography>
      <Typography variant="body1" fontWeight="bold">{data.name}</Typography>
    </Box>
    <NodeHandle type="source" position={Position.Bottom} />
  </Paper>
));
// ২. মার্চেন্ট নোড
const MerchantNode = memo(({ data }) => (
  <Paper sx={{ ...nodeBaseStyle, backgroundColor: '#E8F5E9', border: '1px solid #A5D6A7' }}>
    <NodeHandle type="target" position={Position.Top} />
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar sx={{ width: 40, height: 40, mb: 1, bgcolor: 'success.dark' }}><Storefront /></Avatar>
      <Typography variant="body2" color="textSecondary">{data.title}</Typography>
      <Typography variant="body1" fontWeight="bold">{data.name}</Typography>
    </Box>
    <NodeHandle type="source" position={Position.Bottom} />
  </Paper>
));
// ৩. ট্রানজ্যাকশন নোড
const TransactionNode = memo(({ data }) => (
  <Paper sx={{ ...nodeBaseStyle, backgroundColor: '#FFF3E0', border: '1px solid #FFCC80' }}>
    <NodeHandle type="target" position={Position.Top} />
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar sx={{ width: 40, height: 40, mb: 1, bgcolor: 'warning.dark' }}><CreditCard /></Avatar>
      <Typography variant="body2" color="textSecondary">{data.title}</Typography>
      <Typography variant="body1" fontWeight="bold">{data.name}</Typography>
    </Box>
    <NodeHandle type="source" position={Position.Bottom} />
  </Paper>
));
// ৪. প্রতারক নোড
const FraudsterNode = memo(({ data }) => (
  <Paper sx={{ ...nodeBaseStyle, backgroundColor: '#FFEBEE', border: '2px solid #D32F2F' }}>
    <NodeHandle type="target" position={Position.Top} />
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar sx={{ width: 40, height: 40, mb: 1, bgcolor: 'error.dark' }}><WarningAmber /></Avatar>
      <Typography variant="body2" color="error.dark">{data.title}</Typography>
      <Typography variant="body1" fontWeight="bold">{data.name}</Typography>
    </Box>
    <NodeHandle type="source" position={Position.Bottom} />
  </Paper>
));
const nodeTypes = {
  transaction: TransactionNode, user: UserNode,
  merchant: MerchantNode, fraudster: FraudsterNode,
};
// === কাস্টম নোড ডিজাইন শেষ ===

// --- গ্রাফের ডেটা (অপরিবর্তিত) ---
const initialNodes = [
  { id: '1', type: 'transaction', data: { title: 'Transaction', name: 'T1762747...' }, position: { x: 200, y: 0 } },
  { id: '2', type: 'user', data: { title: 'User', name: 'user_alex_45' }, position: { x: 0, y: 150 } },
  { id: '3', type: 'merchant', data: { title: 'Merchant', name: 'ShadyElectronics.com' }, position: { x: 400, y: 150 } },
  { id: '4', type: 'fraudster', data: { title: 'Known Fraudster', name: 'user_fraud_99' }, position: { x: 400, y: 300 } },
];
// === [সংশোধন] ৯২ নং লাইনের টাইপো ঠিক করা হয়েছে ===
const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: false, style: { strokeWidth: 1.5, stroke: '#555' } },
  { id: 'e1-3', source: '1', target: '3', type: 'smoothstep', animated: false, style: { strokeWidth: 1.5, stroke: '#555' } }, // <-- এই লাইনে ভুল ছিল
  { id: 'e3-4', source: '3', target: '4', type: 'smoothstep', animated: true, style: { stroke: 'red', strokeWidth: 2 } },
];
// --- গ্রাফের ডেটা শেষ ---

// === মূল গ্রাফ কম্পোনেন্ট (অপরিবর্তিত) ===
function FlowGraph({ transactionId }) {
  const { fitView } = useReactFlow();

  useEffect(() => {
    const timer = setTimeout(() => {
      fitView({ padding: 0.2, duration: 200 });
    }, 10); 
    return () => clearTimeout(timer);
  }, [transactionId, fitView]);

  return (
    <ReactFlow
      nodes={initialNodes}
      edges={initialEdges}
      nodeTypes={nodeTypes} 
      fitView
      fitViewOptions={{ padding: 0.2 }}
      proOptions={{ hideAttribution: true }} 
    >
      <MiniMap 
        style={{ 
          backgroundColor: '#ffffff',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          width: 200,
          height: 150,
        }} 
        zoomable 
        pannable 
        nodeColor={(node) => {
          switch (node.type) {
            case 'fraudster': return '#D32F2F';
            case 'transaction': return '#F57C00';
            case 'user': return '#1976D2';
            case 'merchant': return '#388E3C';
            default: return '#BDBDBD';
          }
        }}
        nodeStrokeWidth={2}
        nodeBorderRadius={4}
        maskColor="rgba(240, 240, 240, 0.6)"
      />
      <Controls />
      <Background variant="dots" gap={12} size={1} />
    </ReactFlow>
  );
}
// === গ্রাফ কম্পোনেন্ট শেষ ===


function InvestigationPanel({ selectedTransaction, onClose, onDecision }) {
  
  const transactionData = selectedTransaction?.request;
  const analysis = selectedTransaction?.response;
  
  return (
    <Drawer
      anchor="right"
      open={Boolean(selectedTransaction)}
      onClose={onClose}
    >
      <Box sx={{ width: 700, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* === হেডার (অপরিবর্তিত) === */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" fontWeight="bold">Investigation Panel</Typography>
          <Button onClick={onClose} sx={{ minWidth: 'auto' }}><Close /></Button>
        </Box>
        <Divider />
        
        {/* === মূল কন্টেন্ট (অপরিবর্তিত) === */}
        <Grid container spacing={2} sx={{ mt: 1, flexGrow: 1 }}>
          
          {/* --- বাম কলাম (অপরিবর্তিত) --- */}
          <Grid item xs={5}>
            <Paper sx={{ p: 2, borderRadius: '12px', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">Transaction Details</Typography>
              <Typography variant="body2" color="textSecondary">{analysis?.transaction_id}</Typography>
              <Typography variant="h4" fontWeight="bold" color="error.main" sx={{ mt: 1 }}>
                ${transactionData?.amount?.toFixed(2) || '0.00'}
              </Typography>
              <Chip icon={<WarningAmber />} label={`Risk Score: ${analysis?.risk_score || 'N/A'}%`} color="error" sx={{ mt: 1 }} />
            </Paper>
            <Paper sx={{ p: 2, borderRadius: '12px', backgroundColor: '#FFF9C4' }}>
              <Typography variant="h6" fontWeight="bold">AI Analysis (Explainable AI)</Typography>
              <List dense sx={{ p: 0 }}>
                <ListItem sx={{ p: 0 }}>
                  <ListItemAvatar sx={{ minWidth: 32 }}><Avatar sx={{ width: 24, height: 24, bgcolor: '#FFFBE6' }}><InfoOutlined fontSize="small" color="warning" /></Avatar></ListItemAvatar>
                  <ListItemText primary="Amount is 12x higher than user's average." /> 
                </ListItem>
                <ListItem sx={{ p: 0 }}>
                  <ListItemAvatar sx={{ minWidth: 32 }}><Avatar sx={{ width: 24, height: 24, bgcolor: '#FFFBE6' }}><InfoOutlined fontSize="small" color="warning" /></Avatar></ListItemAvatar>
                  <ListItemText primary="Transaction linked to a known fraudulent merchant." />
                </ListItem>
                <ListItem sx={{ p: 0 }}>
                  <ListItemAvatar sx={{ minWidth: 32 }}><Avatar sx={{ width: 24, height: 24, bgcolor: '#FFFBE6' }}><InfoOutlined fontSize="small" color="warning" /></Avatar></ListItemAvatar>
                  <ListItemText primary="Unusual time of day for this user." />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* --- ডান কলাম (অপরিবর্তিত) --- */}
          <Grid item xs={7} sx={{ height: '600px' }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Fraud Network Graph</Typography>
            <Paper sx={{ borderRadius: '12px', height: '100%', overflow: 'hidden' }}>
              <ReactFlowProvider>
                <FlowGraph transactionId={analysis?.transaction_id} />
              </ReactFlowProvider>
            </Paper> 
          </Grid>
        </Grid>

        {/* === ফুটার (অপরিবর্তিত) === */}
        <Box sx={{ mt: 3, p: 2, borderTop: '1px solid #E0E0E0' }}>
          <Typography variant="h6" fontWeight="bold">Analyst Decision</Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button variant="contained" color="success" size="large" startIcon={<CheckCircleOutline />} onClick={() => onDecision(selectedTransaction, 'APPROVED')}>
              Approve Transaction
            </Button>
            <Button variant="contained" color="error" size="large" startIcon={<Block />} onClick={() => onDecision(selectedTransaction, 'BLOCKED')}>
              Confirm Fraud (Block)
            </Button>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

export default InvestigationPanel;