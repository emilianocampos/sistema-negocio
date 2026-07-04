import dayjs from 'dayjs';

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY HH:mm');
};
