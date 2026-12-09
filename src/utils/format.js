export const money = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(value || 0));
export const dateTime = value => value ? new Date(value).toLocaleString() : '—';
export const unwrapList = data => Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : [];
export const initials = value => String(value || 'Store Admin').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
