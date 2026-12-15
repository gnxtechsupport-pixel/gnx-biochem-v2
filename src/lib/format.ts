export const STATE_CODES: Record<string, string> = {
  Maharashtra: '27', Gujarat: '24', 'Madhya Pradesh': '23', Karnataka: '29',
  Rajasthan: '08', 'Tamil Nadu': '33', 'Andhra Pradesh': '37', Telangana: '36',
  'Uttar Pradesh': '09', Punjab: '03', Haryana: '06', Delhi: '07',
  Bihar: '10', 'West Bengal': '19', Kerala: '32', Odisha: '21',
  Chhattisgarh: '22', Jharkhand: '20', Assam: '18', Uttarakhand: '05',
  'Himachal Pradesh': '02', 'Jammu & Kashmir': '01',
};

export function inrInWords(num: number): string {
  const n = Math.round(Number(num) || 0);
  if (n === 0) return 'INR Zero Only';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = (x: number) => (x < 20 ? ones[x] : tens[Math.floor(x / 10)] + (x % 10 ? ' ' + ones[x % 10] : ''));
  const three = (x: number) => (x >= 100 ? ones[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + two(x % 100);
  let rem = n;
  const parts: string[] = [];
  const cr = Math.floor(rem / 10000000); rem %= 10000000;
  const lk = Math.floor(rem / 100000);   rem %= 100000;
  const th = Math.floor(rem / 1000);     rem %= 1000;
  if (cr) parts.push(three(cr) + ' Crore');
  if (lk) parts.push(two(lk) + ' Lakh');
  if (th) parts.push(two(th) + ' Thousand');
  if (rem) parts.push(three(rem));
  return 'INR ' + parts.join(' ').trim() + ' Only';
}
