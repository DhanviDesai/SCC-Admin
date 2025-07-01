import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar
} from '@mui/material';

// A reusable card for displaying stats on the dashboard
const StatCard = ({ title, value, icon, color }) => {
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 16 }}>
            <Box>
                <Typography variant="subtitle1" color="text.secondary">
                    {title}
                </Typography>
                <Typography variant="h4" component="div" fontWeight="700">
                    {value}
                </Typography>
            </Box>
            <Avatar sx={{ marginLeft:8, backgroundColor: color, width: 56, height: 56 }}>
                {icon}
            </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
