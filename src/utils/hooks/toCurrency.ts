interface TO_CURRENCY_OPTIONS {
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

const toCurrency = (
  amount: number | undefined,
  options?: TO_CURRENCY_OPTIONS,
): string => {
  if (!amount) return 'N/A';

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: options?.currency ?? 'USD',
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 0,
  }).format(amount / 100);
};

export default toCurrency;
