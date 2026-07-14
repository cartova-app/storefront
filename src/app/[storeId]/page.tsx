import {
  IconCategory2,
  IconPhoto,
  IconShieldCheck,
  IconTruckDelivery,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import {
  formatPrice,
  getStore,
  getStoreCategories,
  getStoreProducts,
} from "./storefront-data";

type StoreHomeProps = Readonly<{
  params: Promise<{
    storeId: string;
  }>;
}>;

function getProductImageUrl(product: { images: Array<{ url: string }> }) {
  return product.images[0]?.url;
}

export default async function StoreHome({ params }: StoreHomeProps) {
  const { storeId } = await params;

  const [store, categories, products] = await Promise.all([
    getStore(storeId),
    getStoreCategories(storeId),
    getStoreProducts(storeId),
  ]);

  if (!store) {
    return null;
  }

  const categoryItems = categories?.items ?? [];
  const productItems = products?.items ?? [];
  const spotlightProducts = productItems.slice(0, 6);
  const heroProduct = spotlightProducts[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col justify-center pt-8 lg:pt-16 lg:pb-16 pr-4">
          <div className="space-y-6">
            <h1 className="max-w-[12ch] text-5xl font-semibold tracking-tight text-black sm:text-6xl lg:text-7xl">
              {heroProduct?.name ?? "Premium Goods."}
            </h1>
            <p className="max-w-md text-base leading-relaxed text-black/70 sm:text-lg">
              {heroProduct?.description ??
                "Browse our latest catalog of high quality products tailored for you."}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/${storeId}/search`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Shop Now
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6 border-t border-black/10 pt-6">
            <div className="flex items-center gap-2">
              <IconTruckDelivery className="h-5 w-5 text-black/60" />
              <span className="text-sm font-medium text-black/70">
                Fast Delivery
              </span>
            </div>
            <div className="flex items-center gap-2">
              <IconShieldCheck className="h-5 w-5 text-black/60" />
              <span className="text-sm font-medium text-black/70">
                Secure Checkout
              </span>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-white-soft border border-black/10">
          {heroProduct?.images[0]?.url ? (
            <Image
              src={heroProduct.images[0].url}
              alt={heroProduct.name}
              fill
              className="object-cover"
              unoptimized
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-black/5">
              <IconPhoto className="h-8 w-8 text-black/40" />
            </div>
          )}

          {heroProduct && (
            <div className="absolute bottom-6 left-6 right-6">
              <div className="rounded-[24px] border border-white/20 bg-white/80 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-black">
                      {heroProduct.name}
                    </p>
                    <p className="mt-1 text-sm text-black/60">Featured</p>
                  </div>
                  <Link
                    href={`/${storeId}/products/${heroProduct.id}`}
                    className="rounded-full bg-brand-lime px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#d8ed6b]"
                  >
                    {formatPrice(store.defaultCurrency, heroProduct.price)}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="mt-24 space-y-8">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-tight text-black">
            Shop by Category
          </h2>
          <Link
            href={`/${storeId}/search`}
            className="text-sm font-medium text-black/70 hover:text-black"
          >
            View all categories
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryItems.slice(0, 3).map((category, idx) => (
            <Link
              key={category.id}
              href={`/${storeId}/categories/${category.slug}`}
              className={`group relative overflow-hidden rounded-[24px] border border-black/10 bg-white-soft p-6 transition hover:border-black/20 ${idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="flex h-full min-h-[160px] flex-col justify-between relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                  <IconCategory2 className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-black group-hover:text-black/80 transition">
                    {category.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="mt-24 space-y-8 pb-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold tracking-tight text-black">
            Latest Arrivals
          </h2>
          <Link
            href={`/${storeId}/search`}
            className="inline-flex h-11 items-center rounded-full border border-black/10 bg-transparent px-6 text-sm font-medium text-black transition hover:bg-black/5"
          >
            View all products
          </Link>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productItems.length > 0 ? (
            productItems.slice(0, 8).map((product) => (
              <Link
                key={product.id}
                href={`/${storeId}/products/${product.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-white-soft border border-black/5">
                  {getProductImageUrl(product) ? (
                    <Image
                      src={getProductImageUrl(product) ?? ""}
                      alt={product.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-black/5">
                      <IconPhoto className="h-6 w-6 text-black/40" />
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-medium text-black">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-black/60">
                      {product.categories[0]?.name ?? "Uncategorized"}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-black">
                    {formatPrice(store.defaultCurrency, product.price)}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full rounded-[24px] border border-dashed border-black/15 bg-transparent p-12 text-center text-sm text-black/60">
              No products found in this store.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
