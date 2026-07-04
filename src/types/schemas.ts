import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const saleSchema = z.object({
  product_id: z.string().min(1, 'Selecciona un producto'),
  quantity: z.number().min(1, 'La cantidad debe ser al menos 1'),
  unit_price: z.number().min(0, 'El precio no puede ser negativo'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SaleFormValues = z.infer<typeof saleSchema>;
