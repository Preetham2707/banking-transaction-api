export function formatCurrency(amount, currency = 'USD') {
  const numericAmount = typeof amount === 'number' ? amount : parseFloat(amount || 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numericAmount);
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

export function formatTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date);
}

export function maskCardNumber(cardNumber) {
  if (!cardNumber) return '•••• •••• •••• ••••';
  const clean = cardNumber.replace(/\s+/g, '');
  if (clean.length < 4) return cardNumber;
  const last4 = clean.slice(-4);
  return `•••• •••• •••• ${last4}`;
}

export function formatCardNumber(cardNumber) {
  if (!cardNumber) return '';
  return cardNumber.replace(/\s+/g, '').replace(/(\d{4})/g, '$1 ').trim();
}

export function formatAccountNo(accNo) {
  if (!accNo) return '';
  if (accNo.length <= 4) return accNo;
  return `ACC-${accNo.slice(-4)}`;
}

export function calculateCreditScoreColor(score) {
  if (score >= 740) return { label: 'Excellent', color: '#10b981' };
  if (score >= 670) return { label: 'Good', color: '#3b82f6' };
  if (score >= 580) return { label: 'Fair', color: '#f59e0b' };
  return { label: 'Poor', color: '#ef4444' };
}
