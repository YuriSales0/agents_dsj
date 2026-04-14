/**
 * Cliente MSync -- stub com tipos reais da spec secao 5.
 * A implementacao efetiva aguarda URL+API key de producao.
 */

const BASE_URL = process.env.MSYNC_API_URL ?? 'http://localhost:0';
const API_KEY = process.env.MSYNC_API_KEY ?? '';

export interface MSyncOrder {
  id: string;
  product: string;
  amount: number;
  status: string;
  created_at: string;
  customer_id: string;
}

export interface MSyncChargeback {
  id: string;
  order_id: string;
  amount: number;
  reason: string;
  status: string;
  created_at: string;
}

export interface MSyncRefund {
  id: string;
  order_id: string;
  amount: number;
  reason: string;
  created_at: string;
}

export interface MSyncTracking {
  funnel: {
    ad_click: string | null;
    vitrine_view: string | null;
    add_to_cart: string | null;
    checkout_start: string | null;
    purchase: string | null;
  };
}

export interface MSyncProduct {
  id: string;
  name: string;
  cost: number;
  stock: number;
  supplier: string;
  variants: unknown[];
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });
  if (!res.ok) throw new Error(`MSync GET ${path} falhou: ${res.status}`);
  return res.json() as Promise<T>;
}

export function getOrders(from: string, to: string): Promise<{ orders: MSyncOrder[] }> {
  return get(`/api/orders?from=${from}&to=${to}`);
}

export function getChargebacks(
  from: string,
  to: string,
): Promise<{ chargebacks: MSyncChargeback[] }> {
  return get(`/api/chargebacks?from=${from}&to=${to}`);
}

export function getRefunds(from: string, to: string): Promise<{ refunds: MSyncRefund[] }> {
  return get(`/api/refunds?from=${from}&to=${to}`);
}

export function getTracking(orderId: string): Promise<MSyncTracking> {
  return get(`/api/tracking?order_id=${orderId}`);
}

export function getProducts(): Promise<{ products: MSyncProduct[] }> {
  return get(`/api/products`);
}
