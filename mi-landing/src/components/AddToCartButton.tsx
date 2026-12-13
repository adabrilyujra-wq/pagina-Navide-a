"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/types";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addItem({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.thumbnail ?? product.image ?? "",
          category: product.category,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      className="rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA] active:scale-95"
    >
      {added ? "Añadido ✓" : "Añadir"}
    </button>
  );
}
