'use client';

import { Box, CircularProgress, Typography, Alert } from '@mui/material';
import StatCard from '@/components/ui/StatCard';
import SalesBarChart from '@/components/charts/SalesBarChart';
import ProductsPieChart from '@/components/charts/ProductsPieChart';
import { useSales } from '@/hooks/useSales';
import dayjs from 'dayjs';
import { formatCurrency } from '@/utils/format';
import { calculateVariation } from '@/utils/metrics';

export default function DashboardPage() {
  const { data: sales, isLoading, error } = useSales();

  if (isLoading) {
    return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  }

  if (error) {
    return <Alert severity="error">Error al cargar el panel</Alert>;
  }

  // --- Calculations ---
  const today = dayjs().startOf('day');
  const yesterday = dayjs().subtract(1, 'day').startOf('day');
  const startOfMonth = dayjs().startOf('month');
  const startOfLastMonth = dayjs().subtract(1, 'month').startOf('month');

  let todaySales = 0, yesterdaySales = 0;
  let thisMonthSales = 0, lastMonthSales = 0;
  let todayCount = 0, yesterdayCount = 0;

  const productSalesCount: Record<string, number> = {};
  const salesByDay: Record<string, number> = {};

  sales?.forEach((sale) => {
    const date = dayjs(sale.created_at);
    
    // Today vs Yesterday
    if (date.isAfter(today)) {
      todaySales += sale.total;
      todayCount += 1;
    } else if (date.isAfter(yesterday) && date.isBefore(today)) {
      yesterdaySales += sale.total;
      yesterdayCount += 1;
    }

    // This month vs Last month
    if (date.isAfter(startOfMonth)) {
      thisMonthSales += sale.total;
      
      // Data for Pie chart
      const prodName = sale.product.name;
      productSalesCount[prodName] = (productSalesCount[prodName] || 0) + sale.quantity;
      
      // Data for Bar chart
      const dayStr = date.format('DD/MM');
      salesByDay[dayStr] = (salesByDay[dayStr] || 0) + sale.total;
    } else if (date.isAfter(startOfLastMonth) && date.isBefore(startOfMonth)) {
      lastMonthSales += sale.total;
    }
  });

  const todayVariation = calculateVariation(todaySales, yesterdaySales);
  const monthVariation = calculateVariation(thisMonthSales, lastMonthSales);
  
  const avgTicket = todayCount > 0 ? todaySales / todayCount : 0;
  const yesterdayAvgTicket = yesterdayCount > 0 ? yesterdaySales / yesterdayCount : 0;
  const avgTicketVariation = calculateVariation(avgTicket, yesterdayAvgTicket);

  // Formatting for charts
  const barChartData = Object.keys(salesByDay).slice(-7).map(day => ({
    name: day,
    total: salesByDay[day]
  }));

  const totalProductsSold = Object.values(productSalesCount).reduce((a, b) => a + b, 0);
  const pieChartData = Object.keys(productSalesCount)
    .map(name => ({
      name,
      value: totalProductsSold > 0 ? Math.round((productSalesCount[name] / totalProductsSold) * 100) : 0
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 4); // Top 4

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Panel Principal
      </Typography>

      <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2} mb={4}>
        <StatCard 
          title="Ventas de Hoy" 
          value={formatCurrency(todaySales)} 
          variation={todayVariation}
        />
        <StatCard 
          title="Ventas del Mes" 
          value={formatCurrency(thisMonthSales)} 
          variation={monthVariation} 
        />
        <StatCard 
          title="Cantidad (Hoy)" 
          value={todayCount} 
          variation={calculateVariation(todayCount, yesterdayCount)} 
        />
        <StatCard 
          title="Ticket Promedio" 
          value={formatCurrency(avgTicket)} 
          variation={avgTicketVariation} 
        />
      </Box>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Últimos Días
      </Typography>
      <Box mb={4}>
        {barChartData.length > 0 ? (
          <SalesBarChart data={barChartData} />
        ) : (
          <Typography variant="body2" color="text.secondary">No hay datos suficientes.</Typography>
        )}
      </Box>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Productos Más Vendidos
      </Typography>
      <Box mb={4}>
         {pieChartData.length > 0 ? (
          <ProductsPieChart data={pieChartData} />
        ) : (
          <Typography variant="body2" color="text.secondary">No hay datos suficientes.</Typography>
        )}
      </Box>
    </Box>
  );
}
