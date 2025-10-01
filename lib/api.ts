const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL as string;

export type Product = { code: string; name: string; unit_price: number };
export type OrderItem = { productCode: string; quantity: number };
export type OrderResult = { subtotal: number; tax: number; total: number };

export async function fetchProduct(code: string): Promise<Product | null> {
  const res = await fetch(`${API_BASE}/products/${encodeURIComponent(code)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

export async function createOrder(items: OrderItem[]): Promise<OrderResult> {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Order failed: ${res.status} ${text}`);
  }
  return res.json();
} 