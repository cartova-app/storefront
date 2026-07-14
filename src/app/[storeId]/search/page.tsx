import {
  ChevronRightIcon,
  ImageIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import {
  formatPrice,
  getStore,
  getStoreCategories,
  getStoreProducts,
} from "../storefront-data";

type SearchPageProps = Readonly<{
  params: Promise<{
    storeId: string;
  }>;
  searchParams: Promise<{
    category?: string | string[];
    q?: string | string[];
  }>;
}>;

function firstValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export default async function SearchPage({
  params,
  searchParams,
}: SearchPageProps) {
  const { storeId } = await params;
  const resolvedSearchParams = await searchParams;
  const query = firstValue(resolvedSearchParams.q)?.trim() ?? "";
  const category = firstValue(resolvedSearchParams.category)?.trim() ?? "";

  const [store, categories] = await Promise.all([
    getStore(storeId),
    getStoreCategories(storeId),
  ]);

  const categoryId = category
    ? categories?.items.find((c) => c.slug === category)?.id
    : undefined;

  const results = await (query || categoryId
    ? getStoreProducts(storeId, categoryId || undefined, query || undefined)
    : Promise.resolve(null));

  if (!store) {
    return null;
  }

  const items = results?.items ?? [];
  const categoryLabel =
    categories?.items.find((entry) => entry.slug === category)?.name ??
    category;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
              Search
            </h1>
            <p className="mt-2 text-sm text-black/55">
              Results for what the shopper types.
            </p>
          </div>
          <Link
            href={`/${storeId}`}
            className="inline-flex h-11 items-center rounded-full border border-black/10 bg-white px-4 text-sm font-medium text-black transition hover:bg-black hover:text-white"
          >
            Back to shop
          </Link>
        </div>

        <form action={`/${storeId}/search`} method="get" className="flex gap-3">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search products"
            className="h-12 w-full rounded-full border border-black/10 bg-white px-4 text-sm text-black outline-none placeholder:text-black/35 focus:border-black/30"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-black px-5 text-sm font-semibold text-white"
          >
            <span className="inline-flex items-center gap-2">
              <MagnifyingGlassIcon className="h-4 w-4" />
              Search
            </span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {categories?.items.slice(0, 12).map((entry) => (
            <Link
              key={entry.id}
              href={`/${storeId}/search?category=${entry.slug}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${entry.slug === category ? "border-black bg-black text-white" : "border-black/10 bg-white text-black hover:bg-black hover:text-white"}`}
            >
              <span className="inline-flex items-center gap-1">
                {entry.name}
                <ChevronRightIcon className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>

        {query || category ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-black/55">
                {results?.meta.total ?? items.length} result
                {(results?.meta.total ?? items.length) === 1 ? "" : "s"}
              </p>
              <p className="text-sm text-black/55">
                {categoryLabel || store.name}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.length > 0 ? (
                items.map((product) => (
                  <Link
                    key={product.id}
                    href={`/${storeId}/products/${product.id}`}
                    className="group block overflow-hidden rounded-[28px] border border-black/10 bg-white transition hover:border-black/20"
                  >
                    <div className="relative aspect-[4/3] bg-black/5 overflow-hidden">
                      {product.images[0]?.url ? (
                        <Image
                          src={product.images[0].url}
                          alt={product.name}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-black/5">
                          <ImageIcon className="h-6 w-6 text-black/45" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-sm font-medium text-black group-hover:text-black/80 transition">
                          {product.name}
                        </p>
                        <p className="shrink-0 text-sm font-semibold text-black">
                          {formatPrice(store.defaultCurrency, product.price)}
                        </p>
                      </div>
                      <p className="line-clamp-2 text-sm leading-6 text-black/60">
                        {product.description ??
                          "Premium product from our catalog."}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full rounded-[28px] border border-dashed border-black/15 bg-white p-8 text-sm text-black/60">
                  No results.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-[28px] border border-dashed border-black/15 bg-white p-8 text-sm text-black/60">
            Type a product name or choose a category.
          </div>
        )}
      </section>
    </div>
  );
}
