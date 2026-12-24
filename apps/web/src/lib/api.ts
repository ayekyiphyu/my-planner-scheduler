import { CreateOrderDto, EphemeralOrder, Product } from '@planner/shared';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

export async function submitCheckout(dto: CreateOrderDto): Promise<{
  merchantPaymentId: string;
  redirectUrl: string;
  mode: string;
}> {
  const res = await fetch(`${API_BASE}/payments/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Checkout failed');
  }
  return res.json();
}

export async function fetchOrder(orderId: string): Promise<EphemeralOrder> {
  const res = await fetch(`${API_BASE}/orders/${encodeURIComponent(orderId)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Order not found or expired');
  return res.json();
}
