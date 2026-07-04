'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, MenuItem, Typography, Paper, Box, CircularProgress, Alert } from '@mui/material';
import { saleSchema, SaleFormValues } from '@/types/schemas';
import { useProducts } from '@/hooks/useProducts';
import { useCreateSale } from '@/hooks/useSales';
import { useRouter } from 'next/navigation';

export default function NewSalePage() {
  const router = useRouter();
  const { data: products, isLoading: loadingProducts, error: errorProducts } = useProducts();
  const { mutateAsync: createSale, isPending: creatingSale } = useCreateSale();

  const { control, register, handleSubmit, watch, reset, formState: { errors } } = useForm<SaleFormValues>({
    resolver: zodResolver(saleSchema),
    defaultValues: {
      quantity: 1,
      unit_price: 0,
      product_id: '',
    }
  });

  const selectedProductId = watch('product_id');
  const quantity = watch('quantity');
  const unitPrice = watch('unit_price');
  const total = (quantity || 0) * (unitPrice || 0);

  const handleProductChange = (productId: string, onChange: (value: string) => void) => {
    onChange(productId);
  };

  const onSubmit = async (data: SaleFormValues) => {
    try {
      await createSale({
        product_id: data.product_id,
        quantity: data.quantity,
        unit_price: data.unit_price,
        total: data.quantity * data.unit_price,
      });
      reset();
      router.push('/');
    } catch (e) {
      console.error(e);
    }
  };

  if (loadingProducts) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  if (errorProducts) return <Alert severity="error">Error cargando productos</Alert>;

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: 'divider' }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Registrar Venta
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="product_id"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Producto"
              fullWidth
              margin="normal"
              error={!!errors.product_id}
              helperText={errors.product_id?.message}
              onChange={(e) => handleProductChange(e.target.value, field.onChange)}
            >
              <MenuItem value="">
                <em>Seleccionar...</em>
              </MenuItem>
              {products?.map((product) => (
                <MenuItem key={product.id} value={product.id}>
                  {product.name}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        <Box display="flex" gap={2}>
          <TextField
            {...register('quantity', { valueAsNumber: true })}
            label="Cantidad"
            type="number"
            fullWidth
            margin="normal"
            error={!!errors.quantity}
            helperText={errors.quantity?.message}
            inputProps={{ min: 1 }}
          />

          <TextField
            {...register('unit_price', { valueAsNumber: true })}
            label="Precio Unit."
            type="number"
            fullWidth
            margin="normal"
            error={!!errors.unit_price}
            helperText={errors.unit_price?.message}
            inputProps={{ min: 0, step: 0.01 }}
          />
        </Box>

        <Box sx={{ mt: 3, p: 2, bgcolor: '#eff6ff', borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" color="primary.main" fontWeight="bold">
            Total
          </Typography>
          <Typography variant="h5" color="primary.main" fontWeight="bold">
            ${total.toLocaleString('es-AR')}
          </Typography>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={creatingSale || !selectedProductId}
          sx={{ mt: 3 }}
        >
          {creatingSale ? 'Guardando...' : 'Guardar Venta'}
        </Button>
      </form>
    </Paper>
  );
}
