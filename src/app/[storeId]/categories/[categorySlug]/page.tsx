import { IconChevronRight, IconPhoto } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatPrice,
  getStore,
  getStoreCategories,
  getStoreProducts,
} from "@/app/[storeId]/storefront-data";

type CategoryPageProps = Readonly<{
  params: Promise<{
    storeId: string;
    categorySlug: string;
  }>;
}>;

function getProductImageUrl(product: { images: Array<{ url: string }> }) {
  return product.images[0]?.url;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { storeId, categorySlug } = await params;

  const [store, categories] = await Promise.all([
    getStore(storeId),
    getStoreCategories(storeId),
  ]);

  if (!store || !categories) {
    notFound();
  }

  const category = categories.items.find((c) => c.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const products = await getStoreProducts(storeId, category.id);
  const items = products?.items ?? [];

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
        <Link
          href={`/${storeId}/search`}
          className="hover:text-black transition"
        >
          Categories
        </Link>
        <IconChevronRight className="mx-2 h-4 w-4" />
        <span className="text-black">{category.name}</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          {category.name}
        </h1>
        {category.description && (
          <p className="mt-4 text-lg text-black/70 max-w-2xl">
            {category.description}
          </p>
        )}
      </div>

      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.length > 0 ? (
          items.map((product) => (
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
                </div>
                <p className="shrink-0 text-sm font-semibold text-black">
                  {formatPrice(store.defaultCurrency, product.price)}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full rounded-[24px] border border-dashed border-black/15 bg-transparent p-12 text-center text-sm text-black/60">
            No products found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
