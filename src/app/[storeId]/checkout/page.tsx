import { notFound } from "next/navigation";
import { getStore } from "@/app/[storeId]/storefront-data";
import CheckoutForm from "./checkout-form";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;
  const store = await getStore(storeId);

  if (!store) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-black/60">
          Complete your order securely.
        </p>
      </div>

      <CheckoutForm storeCurrency={store.defaultCurrency} storeId={storeId} />
    </div>
  );
}
