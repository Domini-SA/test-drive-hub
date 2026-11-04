/*
 * Checkout hospedado (Dominipay / Stripe Connect) — mesmo fluxo do gta-vi.
 * A cobrança nasce no servidor (server/checkout.mjs) e o comprador segue para a página do provedor.
 * O browser só manda o produto e a referência do pedido: preço e credenciais ficam no servidor.
 */
export const ORDER_KEY = 'testdrivehub:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };

export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `TD-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

/** Pede ao servidor a URL da página de pagamento. Lança erro se não vier `checkout_url`. */
export async function startCheckout(ref: string, fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ product: 'playbook', ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(ref: string) {
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify({ id: ref, product: 'playbook' }));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}
