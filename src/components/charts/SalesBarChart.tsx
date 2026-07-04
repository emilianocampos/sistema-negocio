'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useTheme } from '@mui/material';

interface DataPoint {
  name: string;
  total: number;
}

export default function SalesBarChart({ data }: { data: DataPoint[] }) {
  const theme = useTheme();

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip 
          cursor={{ fill: theme.palette.action.hover }}
          contentStyle={{ borderRadius: 8, border: 'none', boxShadow: theme.shadows[3] }}
          formatter={(value: number) => [`$${value}`, 'Total']}
        />
        <Bar dataKey="total" fill={theme.palette.primary.main} radius={[4, 4, 0, 0]} barSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
}
