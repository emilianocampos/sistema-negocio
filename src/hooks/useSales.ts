import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSales, createSale } from '@/services/sales.service';

export function useSales() {
  return useQuery({
    queryKey: ['sales'],
    queryFn: getSales,
  });
}

export function useCreateSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSale,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] });
    },
  });
}
