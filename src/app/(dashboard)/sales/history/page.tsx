'use client';

import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Alert, TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';
import { useSales } from '@/hooks/useSales';
import { useState } from 'react';
import { formatCurrency, formatDate } from '@/utils/format';

export default function HistoryPage() {
  const { data: sales, isLoading, error } = useSales();
  const [searchTerm, setSearchTerm] = useState('');

  if (isLoading) {
    return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  }

  if (error) {
    return <Alert severity="error">Error al cargar el historial</Alert>;
  }

  const filteredSales = sales?.filter(sale => 
    sale.product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Historial de Ventas
      </Typography>

      <TextField
        fullWidth
        variant="outlined"
        placeholder="Buscar por producto..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />

      <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
        <Table sx={{ minWidth: 300 }}>
          <TableHead sx={{ bgcolor: 'background.default' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Producto</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Cant.</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Total</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Fecha</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSales && filteredSales.length > 0 ? (
              filteredSales.map((sale) => (
                <TableRow key={sale.id} hover>
                  <TableCell component="th" scope="row">
                    {sale.product.name}
                  </TableCell>
                  <TableCell align="right">{sale.quantity}</TableCell>
                  <TableCell align="right" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                    {formatCurrency(sale.total)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                    {formatDate(sale.created_at)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No se encontraron ventas
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
