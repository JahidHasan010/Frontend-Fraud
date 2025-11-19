// src/pages/Analytics.js

import React, { useState } from 'react';
import { 
  Box, Grid, Paper, Typography, Avatar, Button, 
  CircularProgress, Snackbar, Alert, List, ListItem,
  ListItemAvatar, ListItemText, Divider, Chip 
} from '@mui/material';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { 
  ArrowUpward, AccountBalanceWallet, Block, Download,
  Storefront, Public 
} from '@mui/icons-material';

import { retrainModel, downloadAnalyticsReport } from '../api';
import { saveAs } from 'file-saver';

// --- ডেমো ডেটা ---
const kpiData = [
  { title: 'Total Value Saved', value: '$1,204,500', change: '+15.2%', icon: <AccountBalanceWallet />, color: '#2ECC71' },
  { title: 'Fraud Incidents Blocked', value: '431', change: '+5.1%', icon: <Block />, color: '#E74C3C' },
  { title: 'Model Accuracy', value: '99.87%', change: '+0.1%', icon: <ArrowUpward />, color: '#3498DB' },
];

const barChartData = [
  { name: 'Mon', Genuine: 4000, Fraud: 24 }, { name: 'Tue', Genuine: 3000, Fraud: 13 },
  { name: 'Wed', Genuine: 2000, Fraud: 98 }, { name: 'Thu', Genuine: 2780, Fraud: 39 },
  { name: 'Fri', Genuine: 1890, Fraud: 48 }, { name: 'Sat', Genuine: 2390, Fraud: 38 },
  { name: 'Sun', Genuine: 3490, Fraud: 43 },
];

const pieChartData = [ { name: 'Analyst Approved', value: 400 }, { name: 'Analyst Blocked', value: 300 } ];
const PIE_COLORS = ['#2ECC71', '#E74C3C'];

const flaggedMerchants = [
  { name: 'ShadyElectronics.com', risk: 'High', incidents: 45 },
  { name: 'QuickCash.io', risk: 'High', incidents: 22 },
  { name: 'GlobalGoods.net', risk: 'Medium', incidents: 12 },
  { name: 'LuxuryWares.biz', risk: 'Medium', incidents: 9 },
];

const countryData = [
  { name: 'USA', value: 400 }, { name: 'India', value: 300 },
  { name: 'UK', value: 200 }, { name: 'Brazil', value: 150 },
];
const COUNTRY_COLORS = ['#3498DB', '#F39C12', '#2ECC71', '#E74C3C'];
// --- ডেটা শেষ ---

// KPI কার্ড কম্পোনেন্ট
const KpiCard = ({ title, value, change, icon, color }) => (
  <Paper sx={{ 
    p: 2.5, 
    display: 'flex', 
    alignItems: 'center', 
    borderRadius: '16px', 
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', 
    height: '100%' 
  }}>
    <Avatar sx={{ bgcolor: color, width: 56, height: 56, mr: 2 }}>{icon}</Avatar>
    <Box>
      <Typography variant="subtitle1" color="textSecondary">{title}</Typography>
      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{value}</Typography>
      <Typography variant="body2" sx={{ color: change.startsWith('+') ? 'success.main' : 'error.main', fontWeight: 'medium' }}>
        {change} vs last week
      </Typography>
    </Box>
  </Paper>
);


function Analytics() {
  const [retraining, setRetraining] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleRetrain = async () => {
    setRetraining(true);
    const result = await retrainModel();
    setRetraining(false);
    if (result) { setSnackbarOpen(true); }
  };

  const handleDownload = async () => {
    setDownloading(true);
    const pdfBlob = await downloadAnalyticsReport();
    if (pdfBlob) { saveAs(pdfBlob, 'Fraud_Analytics_Report.pdf'); }
    setDownloading(false);
  };

  return (
    <Box>
      {/* === হেডার এবং বাটন === */}
      <Grid container spacing={3} sx={{ mb: 3 }} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold" sx={{ color: '#111827' }}>
            Analytics Dashboard
          </Typography>
        </Grid>
        <Grid item container xs={12} md={6} spacing={2} justifyContent="flex-end">
          <Grid item>
            <Button variant="contained" color="secondary" size="large" disabled={retraining || downloading} startIcon={retraining ? <CircularProgress size={20} color="inherit" /> : null} onClick={handleRetrain} sx={{ borderRadius: '8px', padding: '10px 16px' }}>
              {retraining ? 'Retraining...' : 'Retrain Model'}
            </Button>
          </Grid>
          <Grid item>
            <Button variant="contained" color="primary" size="large" disabled={downloading || retraining} startIcon={downloading ? <CircularProgress size={20} color="inherit" /> : <Download />} onClick={handleDownload} sx={{ borderRadius: '8px', backgroundColor: '#3498DB', padding: '10px 16px' }}>
              {downloading ? 'Generating...' : 'Download Report'}
            </Button>
          </Grid>
        </Grid>
      </Grid>
      
      {/* === লেআউট রো ১: KPI কার্ড === */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {kpiData.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.title}>
            <KpiCard {...item} />
          </Grid>
        ))}
      </Grid>

      {/* === লেআউট রো ২: চার্ট (পাশাপাশি) === */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        
        {/* বার চার্ট (এটি ঠিক আছে) */}
        <Grid item xs={12} lg={7}>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '400px' }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Daily Transaction Volume</Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={barChartData} margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="Genuine" stackId="a" fill="#2ECC71" name="Genuine Transactions" />
                <Bar dataKey="Fraud" stackId="a" fill="#E74C3C" name="Fraud Incidents" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        
        {/* ডান কলামের দুটি চার্ট */}
        <Grid item xs={12} lg={5}>
          <Grid container spacing={3}>
            {/* পাই চার্ট (অ্যানালিস্ট) */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '400px' }}>
                <Typography variant="h6" fontWeight="bold" mb={2}>Analyst Decision Breakdown</Typography>
                <ResponsiveContainer width="100%" height="90%">
                  <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <Pie 
                      data={pieChartData} 
                      cx="50%" 
                      cy="50%"
                      outerRadius={80} 
                      fill="#8884d8" 
                      dataKey="value" 
                      nameKey="name" 
                      labelLine={false} 
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend /> 
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            
            {/* কান্ট্রি চার্ট */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '400px' }}>
                <Typography variant="h6" fontWeight="bold" mb={2}>Recent Origin by Country</Typography>
                <ResponsiveContainer width="100%" height="90%">
                  <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <Pie 
                      data={countryData} 
                      cx="50%" 
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8" 
                      dataKey="value" 
                      nameKey="name" 
                      labelLine={false} 
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {countryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COUNTRY_COLORS[index % COUNTRY_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend /> 
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* লেআউট রো ৩: মার্চেন্ট লিস্ট */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)', height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Top Flagged Merchants</Typography>
            <List sx={{ p: 0 }}>
              {flaggedMerchants.map((merchant, index) => (
                <React.Fragment key={merchant.name}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: merchant.risk === 'High' ? '#FFF0F0' : '#FFF9E0' }}>
                        <Storefront sx={{ color: merchant.risk === 'High' ? '#E74C3C' : '#F39C12' }} />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText 
                      primary={<Typography fontWeight="medium">{merchant.name}</Typography>}
                      secondary={`${merchant.incidents} incidents`}
                    />
                    <Chip label={merchant.risk} color={merchant.risk === 'High' ? 'error' : 'warning'} size="small" />
                  </ListItem>
                  {index < flaggedMerchants.length - 1 && <Divider variant="inset" component="li" />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Snackbar (অপরিবর্তিত) */}
      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={() => setSnackbarOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: '100%' }}>
          AI Model retraining has started in the background!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Analytics;