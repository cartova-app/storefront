"use client";

import {
  IconCategory2,
  IconChevronDown,
  IconChevronRight,
  IconHome2,
  IconPackage,
  IconPhoto,
  IconSearch,
  IconShoppingCart,
  IconTrash,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/components/cart-store";
import type {
  PublicCategory,
  PublicProduct,
  PublicStore,
} from "./storefront-data";
import { formatPrice } from "./storefront-data";

type StoreHeaderProps = Readonly<{
  storeId: string;
  store: PublicStore;
  categories: PublicCategory[];
  featuredProducts: PublicProduct[];
}>;

function getProductImageUrl(product: PublicProduct) {
  return product.images[0]?.url;
}

export default function StoreHeader({
  storeId,
  store,
  categories,
  featuredProducts,
}: StoreHeaderProps) {
  const categoryGroups = categories.slice(0, 12);
  const featured = featuredProducts.slice(0, 4);

  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted
    ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
    : 0;
  const cartTotal = mounted
    ? cartItems.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0,
      )
    : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href={`/${storeId}`}
          className="flex items-center gap-3 rounded-full pr-2 transition hover:opacity-90"
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-brand-lime text-sm font-bold text-black">
            {store.logo ? (
              <Image
                src={store.logo.url}
                alt=""
                width={44}
                height={44}
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              store.name.slice(0, 1)
            )}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] uppercase tracking-[0.22em] text-black/45">
              Shop
            </span>
            <span className="max-w-[14rem] truncate text-lg font-semibold tracking-tight text-black sm:text-xl">
              {store.name}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-2 lg:flex"
        >
          <Link
            href={`/${storeId}`}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-black/70 transition hover:bg-black/5 hover:text-black"
          >
            <IconHome2 className="h-4 w-4" />
            Home
          </Link>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-black/70 transition hover:bg-black/5 hover:text-black"
            >
              <IconCategory2 className="h-4 w-4" />
              Categories
              <IconChevronDown className="h-4 w-4" />
            </button>
            <div className="pointer-events-none absolute left-0 top-full mt-3 w-[34rem] translate-y-1 rounded-[28px] border border-black/10 bg-white p-4 opacity-0 shadow-[0_28px_70px_rgba(0,0,0,0.14)] transition before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-2">
                {categoryGroups.map((category) => (
                  <Link
                    key={category.id}
                    href={`/${storeId}/categories/${category.slug}`}
                    className="flex items-center justify-between rounded-2xl border border-black/5 bg-white-soft px-4 py-3 text-sm text-black transition hover:-translate-y-0.5 hover:bg-brand-lime"
                  >
                    <span className="font-medium">{category.name}</span>
                    <IconChevronRight className="h-4 w-4 text-black/45" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-black/70 transition hover:bg-black/5 hover:text-black"
            >
              <IconPackage className="h-4 w-4" />
              Shop
              <IconChevronDown className="h-4 w-4" />
            </button>
            <div className="pointer-events-none absolute left-0 top-full mt-3 w-[28rem] translate-y-1 rounded-[28px] border border-black/10 bg-white p-4 opacity-0 shadow-[0_28px_70px_rgba(0,0,0,0.14)] transition before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid gap-3">
                {featured.map((product) => (
                  <Link
                    key={product.id}
                    href={`/${storeId}/products/${product.id}`}
                    className="grid grid-cols-[88px_1fr] gap-3 rounded-2xl border border-black/5 bg-white-soft p-2 transition hover:-translate-y-0.5 hover:bg-brand-lavender"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-white">
                      {getProductImageUrl(product) ? (
                        <Image
                          src={getProductImageUrl(product) ?? ""}
                          alt={product.name}
                          width={88}
                          height={88}
                          className="h-full w-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="flex aspect-square items-center justify-center bg-black/5">
                          <IconPhoto className="h-4 w-4 text-black/45" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center pr-1">
                      <span className="text-sm font-medium text-black">
                        {product.name}
                      </span>
                      <span className="mt-1 flex items-center gap-1 text-xs text-black/45">
                        Featured
                        <IconChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <form
            action={`/${storeId}/search`}
            method="get"
            className="hidden items-center lg:flex"
          >
            <label className="flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white px-4 shadow-sm transition focus-within:border-black/30">
              <IconSearch className="h-4 w-4 text-black/45" />
              <input
                type="search"
                name="q"
                placeholder="Search products"
                className="w-52 border-0 bg-transparent p-0 text-sm text-black outline-none placeholder:text-black/30 focus:w-64"
              />
              <button
                type="submit"
                className="rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white"
              >
                Search
              </button>
            </label>
          </form>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-4 text-sm font-medium text-black transition hover:bg-black hover:text-white"
            >
              <IconShoppingCart className="h-4 w-4" />
              Cart
              {mounted && totalItems > 0 && (
                <span
                  className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-lime text-[10px] font-bold text-black"
                  aria-live="polite"
                >
                  {totalItems}
                </span>
              )}
            </button>
            <div className="pointer-events-none absolute right-0 top-full mt-3 w-[22rem] translate-y-1 rounded-[24px] border border-black/10 bg-white p-5 opacity-0 shadow-[0_28px_70px_rgba(0,0,0,0.14)] transition before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="flex items-center justify-between border-b border-black/5 pb-3">
                <p className="text-sm font-semibold text-black">Your Cart</p>
                <p className="text-xs text-black/50">{totalItems} items</p>
              </div>

              <div className="mt-3 grid gap-3 max-h-80 overflow-y-auto">
                {mounted && cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-start gap-3"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white-soft border border-black/5">
                        {getProductImageUrl(item.product) ? (
                          <Image
                            src={getProductImageUrl(item.product) ?? ""}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : null}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-black line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-black/50">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <div className="flex flex-col items-end justify-between self-stretch">
                        <p className="text-sm font-semibold text-black">
                          {formatPrice(
                            store.defaultCurrency,
                            item.product.price * item.quantity,
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="text-black/40 hover:text-red-500 transition"
                        >
                          <IconTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-4 text-sm leading-6 text-black/60 text-center">
                    Your cart is empty.
                  </p>
                )}
              </div>

              {mounted && cartItems.length > 0 && (
                <div className="mt-4 border-t border-black/5 pt-4">
                  <div className="flex justify-between mb-4">
                    <span className="text-sm font-semibold">Subtotal</span>
                    <span className="text-sm font-semibold">
                      {formatPrice(store.defaultCurrency, cartTotal)}
                    </span>
                  </div>
                  <Link
                    href={`/${storeId}/checkout`}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-brand-lime px-4 text-sm font-semibold text-black transition hover:bg-[#d8ed6b]"
                  >
                    Checkout
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
