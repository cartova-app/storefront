"use client";

import { IconCheck, IconMinus, IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import type { PublicProduct } from "@/app/[storeId]/storefront-data";
import { useCartStore } from "@/components/cart-store";

export default function AddToCartButton({
  product,
}: {
  product: PublicProduct;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4 mt-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 items-center rounded-full border border-black/10 bg-white px-2">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5"
            aria-label="Decrease quantity"
          >
            <IconMinus className="h-4 w-4 text-black" />
          </button>
          <span className="w-8 text-center text-sm font-semibold text-black">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5"
            aria-label="Increase quantity"
          >
            <IconPlus className="h-4 w-4 text-black" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-8 text-sm font-semibold transition-all ${
            added
              ? "bg-brand-mint text-black"
              : "bg-black text-white hover:-translate-y-0.5"
          }`}
        >
          {added ? (
            <>
              <IconCheck className="h-5 w-5" /> Added to Cart
            </>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>
    </div>
  );
}
