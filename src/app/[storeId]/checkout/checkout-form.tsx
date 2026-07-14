"use client";

import {
  IconCheck,
  IconShieldCheck,
  IconTruckDelivery,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/app/[storeId]/storefront-data";
import { useCartStore } from "@/components/cart-store";

export default function CheckoutForm({
  storeCurrency,
  storeId,
}: {
  storeCurrency: string;
  storeId: string;
}) {
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call for client-side only checkout
    setTimeout(() => {
      clearCart();
      setStep(3);
      setIsSubmitting(false);
    }, 1500);
  };

  if (!mounted)
    return (
      <div className="h-96 flex items-center justify-center text-black/50">
        Loading cart...
      </div>
    );

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[32px] border border-black/10 bg-white-soft py-20 px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-mint text-black mb-6">
          <IconCheck className="h-10 w-10" />
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-black">
          Order Confirmed!
        </h2>
        <p className="mt-4 max-w-md text-black/70">
          Thank you for your purchase. We've received your order and will email
          you the tracking details shortly.
        </p>
        <Link
          href={`/${storeId}`}
          className="mt-8 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[32px] border border-dashed border-black/20 bg-transparent py-20 px-4 text-center">
        <p className="text-lg font-medium text-black/60">Your cart is empty.</p>
        <Link
          href={`/${storeId}/search`}
          className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        {/* Shipping Form */}
        <div
          className={`rounded-[24px] border ${step === 1 ? "border-black/20 bg-white-soft" : "border-black/10 bg-white opacity-60"} p-6 transition-all`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
              1
            </div>
            <h2 className="text-xl font-semibold text-black">
              Shipping Information
            </h2>
          </div>

          {step === 1 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStep(2);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-black/70 mb-1"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    required
                    type="text"
                    className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-black/70 mb-1"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    required
                    type="text"
                    className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black/70 mb-1"
                >
                  Email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                />
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-black/70 mb-1"
                >
                  Address
                </label>
                <input
                  id="address"
                  required
                  type="text"
                  className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-black/70 mb-1"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    required
                    type="text"
                    className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                  />
                </div>
                <div>
                  <label
                    htmlFor="postalCode"
                    className="block text-sm font-medium text-black/70 mb-1"
                  >
                    Postal Code
                  </label>
                  <input
                    id="postalCode"
                    required
                    type="text"
                    className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-brand-lime"
                  />
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="h-12 rounded-full bg-black px-8 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Continue to Payment
                </button>
              </div>
            </form>
          ) : (
            <div className="flex justify-between items-center text-sm">
              <span className="text-black/60">
                John Doe, 123 Main St, New York, NY 10001
              </span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="font-semibold text-black underline"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {/* Payment Form */}
        <div
          className={`rounded-[24px] border ${step === 2 ? "border-black/20 bg-white-soft" : "border-black/10 bg-white opacity-60"} p-6 transition-all`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
              2
            </div>
            <h2 className="text-xl font-semibold text-black">Payment</h2>
          </div>

          {step === 2 ? (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="rounded-xl border border-black/10 bg-white p-4">
                <p className="text-sm font-medium text-black/60 mb-4">
                  Simulated Payment (No real card required)
                </p>
                <div>
                  <label
                    htmlFor="cardNumber"
                    className="block text-sm font-medium text-black/70 mb-1"
                  >
                    Card Number
                  </label>
                  <input
                    id="cardNumber"
                    required
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    className="h-12 w-full rounded-xl border border-black/10 bg-white-soft px-4 text-sm outline-none focus:border-brand-lime"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <label
                      htmlFor="expiry"
                      className="block text-sm font-medium text-black/70 mb-1"
                    >
                      Expiry
                    </label>
                    <input
                      id="expiry"
                      required
                      type="text"
                      placeholder="MM/YY"
                      className="h-12 w-full rounded-xl border border-black/10 bg-white-soft px-4 text-sm outline-none focus:border-brand-lime"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cvc"
                      className="block text-sm font-medium text-black/70 mb-1"
                    >
                      CVC
                    </label>
                    <input
                      id="cvc"
                      required
                      type="text"
                      placeholder="123"
                      className="h-12 w-full rounded-xl border border-black/10 bg-white-soft px-4 text-sm outline-none focus:border-brand-lime"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="h-12 w-full flex items-center justify-center rounded-full bg-brand-lime px-8 text-sm font-semibold text-black transition hover:bg-[#d8ed6b] disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Processing..."
                    : `Pay ${formatPrice(storeCurrency, total)}`}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-sm text-black/60">
              Complete shipping first.
            </div>
          )}
        </div>
      </div>

      {/* Order Summary sidebar */}
      <div>
        <div className="sticky top-24 rounded-[28px] border border-black/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-black mb-6">
            Order Summary
          </h2>
          <div className="max-h-96 overflow-y-auto pr-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white-soft border border-black/5">
                  {item.product.images[0]?.url && (
                    <Image
                      src={item.product.images[0].url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <p className="text-sm font-medium text-black line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-black/50 mt-1">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <p className="text-sm font-semibold text-black">
                    {formatPrice(
                      storeCurrency,
                      item.product.price * item.quantity,
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-black/10 pt-6 space-y-3">
            <div className="flex justify-between text-sm text-black/60">
              <span>Subtotal</span>
              <span>{formatPrice(storeCurrency, total)}</span>
            </div>
            <div className="flex justify-between text-sm text-black/60">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-black pt-3 border-t border-black/5">
              <span>Total</span>
              <span>{formatPrice(storeCurrency, total)}</span>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-black/5 pt-6">
            <div className="flex items-center gap-2 text-xs text-black/50">
              <IconShieldCheck className="h-4 w-4" />
              <span>Secure, encrypted checkout.</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-black/50">
              <IconTruckDelivery className="h-4 w-4" />
              <span>Free delivery on all orders.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
