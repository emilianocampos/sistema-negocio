'use client';

import { Paper, Typography, Box } from '@mui/material';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  variation?: number; // percentage
  subtitle?: string;
}

export default function StatCard({ title, value, variation, subtitle }: StatCardProps) {
  const isPositive = variation !== undefined && variation >= 0;
  
  return (
    <Paper sx={{ p: 2, borderRadius: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Typography variant="body2" color="text.secondary" fontWeight={500} mb={1}>
        {title}
      </Typography>
      <Typography variant="h5" fontWeight="bold" mb={1}>
        {value}
      </Typography>
      
      {variation !== undefined && (
        <Box display="flex" alignItems="center" gap={0.5}>
          {isPositive ? (
            <ArrowUpward sx={{ fontSize: 16, color: 'success.main' }} />
          ) : (
            <ArrowDownward sx={{ fontSize: 16, color: 'error.main' }} />
          )}
          <Typography variant="body2" color={isPositive ? 'success.main' : 'error.main'} fontWeight="bold">
            {isPositive ? '+' : ''}{variation.toFixed(1)}%
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary" ml={1}>
              {subtitle}
            </Typography>
          )}
        </Box>
      )}
    </Paper>
  );
}
