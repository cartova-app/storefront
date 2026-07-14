import { cache } from "react";

const API_BASE_URL =
  process.env.CARTOVA_API_BASE_URL ?? "https://api.cartova.dev";
const DEFAULT_REVALIDATE_SECONDS =
  process.env.NODE_ENV === "development" ? 0 : 120;

export type PublicStore = {
  id: string;
  name: string;
  domain: string | null;
  description: string | null;
  logo: {
    key: string;
    url: string;
  } | null;
  theme: string;
  type: string;
  defaultCurrency: string;
  allowedCurrencies: string[];
};

export type PublicCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: {
    key: string;
    url: string;
  } | null;
  isMain: boolean;
  parentId: string | null;
  visible: boolean;
};

export type PublicProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  quantity: number;
  visible: boolean;
  images: Array<{
    key: string;
    url: string;
  }>;
  categories: PublicCategory[];
};

export type PublicPage<T> = {
  items: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

async function fetchPublicJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        accept: "application/json",
      },
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export const getStore = cache(async (storeRef: string) => {
  return fetchPublicJson<PublicStore>(
    `/api/public/stores/${encodeURIComponent(storeRef)}`,
  );
});

export const getStoreCategories = cache(async (storeRef: string) => {
  return fetchPublicJson<PublicPage<PublicCategory>>(
    `/api/public/stores/${encodeURIComponent(storeRef)}/categories?sort=asc&sortBy=name&page=1&limit=100`,
  );
});

export const getStoreProducts = cache(
  async (storeRef: string, categorySlug?: string, query?: string) => {
    const params = new URLSearchParams({
      sort: "desc",
      sortBy: "createdAt",
      page: "1",
      limit: "8",
    });

    if (categorySlug) {
      params.set("categories", categorySlug);
    }

    if (query) {
      params.set("q", query);
    }

    return fetchPublicJson<PublicPage<PublicProduct>>(
      `/api/public/stores/${encodeURIComponent(storeRef)}/products?${params.toString()}`,
    );
  },
);

export const getStoreProduct = cache(
  async (storeRef: string, productId: string) => {
    return fetchPublicJson<PublicProduct>(
      `/api/public/stores/${encodeURIComponent(storeRef)}/products/${encodeURIComponent(productId)}`,
    );
  },
);

export function formatPrice(currency: string, value: number) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${value.toFixed(value % 1 === 0 ? 0 : 2)} ${currency}`;
  }
}

export function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function toReadableDate(dateLike: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateLike));
}
