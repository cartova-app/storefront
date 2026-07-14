import { IconChevronRight, IconPhoto } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatPrice,
  getStore,
  getStoreProduct,
  getStoreProducts,
} from "@/app/[storeId]/storefront-data";
import AddToCartButton from "./add-to-cart-button";

type ProductPageProps = Readonly<{
  params: Promise<{
    storeId: string;
    productId: string;
  }>;
}>;

export default async function ProductPage({ params }: ProductPageProps) {
  const { storeId, productId } = await params;

  const [store, product] = await Promise.all([
    getStore(storeId),
    getStoreProduct(storeId, productId),
  ]);

  if (!store || !product) {
    notFound();
  }

  const category = product.categories[0];

  const recommendedResponse = await getStoreProducts(storeId, category?.id);
  let recommendedItems =
    recommendedResponse?.items.filter((p) => p.id !== product.id) ?? [];

  if (recommendedItems.length < 4) {
    const fallbackResponse = await getStoreProducts(storeId);
    const fallbackItems =
      fallbackResponse?.items.filter(
        (p) =>
          p.id !== product.id && !recommendedItems.some((r) => r.id === p.id),
      ) ?? [];
    recommendedItems = [...recommendedItems, ...fallbackItems].slice(0, 4);
  } else {
    recommendedItems = recommendedItems.slice(0, 4);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center text-sm font-medium text-black/60"
      >
        <Link href={`/${storeId}`} className="hover:text-black transition">
          Home
        </Link>
        <IconChevronRight className="mx-2 h-4 w-4" />
        {category ? (
          <>
            <Link
              href={`/${storeId}/categories/${category.slug}`}
              className="hover:text-black transition"
            >
              {category.name}
            </Link>
            <IconChevronRight className="mx-2 h-4 w-4" />
          </>
        ) : null}
        <span className="text-black line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-white-soft border border-black/10">
            {product.images[0]?.url ? (
              <Image
                src={product.images[0].url}
                alt={product.name}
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
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.slice(1, 5).map((img, i) => (
                <div
                  key={img.url}
                  className="relative aspect-square overflow-hidden rounded-[16px] bg-white-soft border border-black/10"
                >
                  <Image
                    src={img.url}
                    alt={`${product.name} thumbnail ${i}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col pt-4 lg:pt-10">
          <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-medium text-black">
            {formatPrice(store.defaultCurrency, product.price)}
          </p>

          <div className="mt-8 border-t border-black/10 pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-black/50">
              Description
            </h2>
            <div className="mt-4 prose prose-sm max-w-none text-black/75 leading-relaxed">
              {product.description ? (
                <p>{product.description}</p>
              ) : (
                <p className="italic text-black/50">
                  No description available for this product.
                </p>
              )}
            </div>
          </div>

          <AddToCartButton product={product} />

          {/* Additional details */}
          <div className="mt-12 space-y-6 border-t border-black/10 pt-8">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-black">Availability</span>
              <span className="text-black/70">In Stock</span>
            </div>
            {category && (
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-black">Category</span>
                <span className="text-black/70">{category.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Usually Bought Together */}
      {recommendedItems.length > 0 && (
        <div className="mt-24 border-t border-black/5 pt-12">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-black">
            Usually Bought Together
          </h2>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedItems.map((item) => (
              <Link
                key={item.id}
                href={`/${storeId}/products/${item.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-white-soft border border-black/5">
                  {item.images[0]?.url ? (
                    <Image
                      src={item.images[0].url}
                      alt={item.name}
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
                      {item.name}
                    </h3>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-black">
                    {formatPrice(store.defaultCurrency, item.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
