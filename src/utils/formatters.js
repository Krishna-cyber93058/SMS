// Utility helpers for Indian currency, dates, grades, and number-to-words

export function formatINR(amount) {
  const num = Number(amount || 0);
  return '₹' + num.toLocaleString('en-IN');
}

export function formatDateIN(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDaysAgoISO(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calculateGrade(percentage) {
  const p = Number(percentage || 0);
  if (p >= 91) return { grade: 'A1', remark: 'Outstanding' };
  if (p >= 81) return { grade: 'A2', remark: 'Excellent' };
  if (p >= 71) return { grade: 'B1', remark: 'Very Good' };
  if (p >= 61) return { grade: 'B2', remark: 'Good' };
  if (p >= 51) return { grade: 'C1', remark: 'Above Average' };
  if (p >= 41) return { grade: 'C2', remark: 'Average' };
  if (p >= 33) return { grade: 'D', remark: 'Pass' };
  return { grade: 'E', remark: 'Needs Improvement' };
}

export function calculateDivision(percentage) {
  const p = Number(percentage || 0);
  if (p >= 60) return 'First Division (I)';
  if (p >= 45) return 'Second Division (II)';
  if (p >= 33) return 'Third Division (III)';
  return 'Detained / Supplementary';
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitsToWords(n) {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return TENS[t] + (o ? ' ' + ONES[o] : '');
}

function threeDigitsToWords(n) {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  let str = '';
  if (h) str += ONES[h] + ' Hundred';
  if (rest) str += (str ? ' ' : '') + twoDigitsToWords(rest);
  return str;
}

export function numberToIndianWords(num) {
  const n = Math.floor(Math.abs(Number(num || 0)));
  if (n === 0) return 'Zero Rupees Only';

  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  const parts = [];
  if (crore) parts.push(twoDigitsToWords(crore) + ' Crore');
  if (lakh) parts.push(twoDigitsToWords(lakh) + ' Lakh');
  if (thousand) parts.push(twoDigitsToWords(thousand) + ' Thousand');
  if (rest) parts.push(threeDigitsToWords(rest));

  return parts.join(' ') + ' Rupees Only';
}

export function maskAadhaar(aadhaar) {
  if (!aadhaar) return 'XXXX-XXXX-0000';
  const digits = String(aadhaar).replace(/\D/g, '');
  if (digits.length < 4) return 'XXXX-XXXX-' + digits.padStart(4, '0');
  return 'XXXX-XXXX-' + digits.slice(-4);
}
