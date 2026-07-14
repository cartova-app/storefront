import type { Metadata } from "next";
import Link from "next/link";
import StoreHeader from "./store-header";
import {
  getStore,
  getStoreCategories,
  getStoreProducts,
} from "./storefront-data";

type StoreLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{
    storeId: string;
  }>;
}>;

export default async function StoreLayout({
  children,
  params,
}: StoreLayoutProps) {
  const { storeId } = await params;
  const [store, categories, products] = await Promise.all([
    getStore(storeId),
    getStoreCategories(storeId),
    getStoreProducts(storeId),
  ]);

  if (!store) {
    return (
      <main className="min-h-[100dvh] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[calc(100dvh-3rem)] max-w-3xl items-center justify-center rounded-[32px] border border-black/10 bg-white/80 p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.08)] backdrop-blur">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/50">
              Store not found
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-black">
              That store route could not be loaded.
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-6 text-black/65">
              Check the store id in the URL or verify the public store exists in
              Cartova.
            </p>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white"
            >
              Back to launcher
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const mainCategories = categories?.items ?? [];

  return (
    <div className="min-h-[100dvh] text-black">
      <StoreHeader
        storeId={storeId}
        store={store}
        categories={mainCategories}
        featuredProducts={products?.items ?? []}
      />

      <main>{children}</main>

      <footer className="border-t border-black/10 bg-black text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Browse and checkout.
            </h2>
            <p className="max-w-md text-sm leading-6 text-white/70">
              {store.description ??
                "Products, categories, and checkout-ready browsing."}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Categories</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {mainCategories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/${storeId}/categories/${category.slug}`}
                    className="transition hover:text-brand-lime"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Account</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <Link href="/" className="transition hover:text-brand-lime">
                  Home
                </Link>
              </li>
              <li>
                <a href="#top" className="transition hover:text-brand-lime">
                  Orders
                </a>
              </li>
              <li>
                <a href="#top" className="transition hover:text-brand-lime">
                  Saved items
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Checkout</p>
            <p className="mt-4 text-sm leading-6 text-white/70">
              Fast checkout and clear delivery options.
            </p>
            <form className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Promo code"
                className="h-12 w-full rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-brand-lime/70"
              />
              <button
                type="submit"
                className="h-12 w-full rounded-full bg-brand-lime px-4 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Apply
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50 sm:px-6 lg:px-8">
          Prices shown in {store.defaultCurrency}.
        </div>
      </footer>
    </div>
  );
}

export async function generateMetadata({
  params,
}: StoreLayoutProps): Promise<Metadata> {
  const { storeId } = await params;
  const store = await getStore(storeId);

  if (!store) {
    return {
      title: "Store not found",
    };
  }

  return {
    title: store.name,
    description: store.description ?? `Shop ${store.name}`,
  };
}
