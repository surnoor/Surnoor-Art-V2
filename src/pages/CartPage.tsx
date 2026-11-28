import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { trackBeginCheckout } from "../utils/analytics";
import { X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import PaymentLogos from "../components/PaymentLogos";

async function startCartCheckout(
  items: { priceId: string; quantity: number }[],
  siteUrl: string
): Promise<string> {
  const apiBase = ((import.meta.env.VITE_API_URL as string | undefined) ?? "").replace(/\/$/, "");
  const res = await fetch(`${apiBase}/api/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, siteUrl }),
  });
  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? "Could not create checkout session");
  return data.url;
}

export default function CartPage() {
  const { items, removeFromCart, subtotal, currency } = useCart();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Cart — Surnoor Sembhi";
  }, []);

  async function handleCheckout() {
    if (items.length === 0) return;
    trackBeginCheckout(items.length, subtotal);
    setCheckoutLoading(true);
    setCheckoutError(null);
    try {
      const url = await startCartCheckout(
        items.map((item) => ({ priceId: item.priceId, quantity: 1 })),
        window.location.origin
      );
      window.location.href = url;
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : "Something went wrong");
      setCheckoutLoading(false);
    }
  }

  return (
    <motion.div 
      initial={{ clipPath: "circle(0% at calc(100% - 40px) calc(100% - 40px))" }}
      animate={{ clipPath: "circle(150% at 100% 100%)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-background"
    >
      <main className="swiss-container py-16 md:py-24">
        {items.length === 0 ? (
          <div>
            <h1 className="font-serif text-4xl font-light mb-8">Your cart is empty.</h1>
            <Link
              href="/shop"
              className="text-[10px] tracking-[0.15em] uppercase border border-primary text-primary px-5 py-2.5 hover:bg-primary hover:text-background transition-colors inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Cart items — left */}
            <div className="lg:col-span-8">
              <h1 className="text-xs tracking-[0.2em] uppercase mb-8">Shopping Cart</h1>

              <div className="">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className=" py-6 flex items-start gap-5"
                  >
                    {/* Thumbnail */}
                    <Link href={`/shop/${item.productId}`} className="flex-shrink-0">
                      <div className="w-20 h-24 bg-card overflow-hidden">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain p-1"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-[10px] text-muted-foreground uppercase">No image</span>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/shop/${item.productId}`}>
                        <p className="font-serif text-base leading-snug hover:text-primary transition-colors">
                          {item.name}
                        </p>
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatPrice(item.price, item.currency)}
                      </p>
                      <p className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground/60 mt-2">
                        Qty: 1
                      </p>
                    </div>

                    {/* Price + remove */}
                    <div className="flex flex-col items-end gap-3 flex-shrink-0">
                      <p className="text-sm font-medium">
                        {formatPrice(item.price, item.currency)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/shop"
                  className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  ← Continue shopping
                </Link>
              </div>
            </div>

            {/* Order summary — right */}
            <div className="lg:col-span-4">
              <h2 className="text-xs tracking-[0.2em] uppercase mb-6">Summary</h2>

              <div className=" pt-5 space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Shipping</span>
                  {subtotal >= 10000 ? (
                    <span className="text-primary font-medium tracking-[0.1em]">Free Delivery ($100+)</span>
                  ) : (
                    <span className="text-muted-foreground">Calculated at checkout</span>
                  )}
                </div>
              </div>

              <div className=" pt-5 mb-8">
                <div className="flex justify-between text-sm font-medium">
                  <span>Total</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">
                  {subtotal >= 10000 ? "Shipping is on us." : "Shipping added at checkout"}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                  className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 uppercase tracking-widest text-xs mt-2 transition-colors"
                >
                  {checkoutLoading ? "Redirecting…" : "Proceed to Checkout"}
                </button>

                <p className="text-[11px] text-muted-foreground leading-relaxed text-center pt-1">
                  14-day returns on original works and prints.{" "}
                  <Link
                    href="/payment-and-shipping#refund-policy"
                    className="underline underline-offset-2 text-foreground hover:opacity-70 transition-opacity"
                  >
                    Refund policy
                  </Link>
                </p>
                
                <div className="flex flex-col items-center gap-4 mt-6">
                  <PaymentLogos className="scale-90 origin-center" />
                  <a 
                    href="https://stripe.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity"
                  >
                    <span className="text-[9px] tracking-widest uppercase text-foreground">Powered by</span>
                    <img src="/assets/images/stripe.svg" alt="Stripe" className="h-[14px] w-auto object-contain" />
                  </a>
                </div>
              </div>

              {checkoutError && (
                <p className="text-[10px] text-red-600 mt-3">{checkoutError}</p>
              )}
            </div>
          </div>
        )}
      </main>
    </motion.div>
  );
}
