"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { useAuth } from "./AuthProvider";
import { formatPrice, prettyCategory } from "@/lib/format";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, removeItem, checkout } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen) setDone(null);
  }, [isOpen]);

  const handleCheckout = () => {
    if (!user) {
      closeCart();
      router.push("/login?next=/dashboard");
      return;
    }
    const order = checkout(user.email);
    if (order) setDone(order.id);
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-[#173D2B]/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Carrito de compras"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#F8F3EA] text-[#173D2B] shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-[#173D2B]/10 px-6 py-5">
          <h2 className="font-serif text-2xl">Tu carrito</h2>
          <button type="button" onClick={closeCart} aria-label="Cerrar carrito" className="rounded-full border border-[#173D2B]/30 px-3 py-1 text-sm">
            ✕
          </button>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E5ABBC] text-2xl">✓</div>
            <h3 className="mt-6 font-serif text-2xl">¡Pedido registrado!</h3>
            <p className="mt-2 text-sm text-[#173D2B]/70">Tu pedido {done} ya aparece en tu panel.</p>
            <Link
              href="/dashboard"
              onClick={closeCart}
              className="mt-8 rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA]"
            >
              Ver mi panel
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-serif text-2xl">Tu carrito está vacío</p>
            <p className="mt-2 text-sm text-[#173D2B]/70">Agrega plantas, semillas o herramientas desde el catálogo.</p>
            <Link
              href="/#catalogo"
              onClick={closeCart}
              className="mt-8 rounded-full border border-[#173D2B] px-6 py-2.5 text-sm transition hover:bg-[#173D2B] hover:text-[#F8F3EA]"
            >
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-[#173D2B]/10 overflow-y-auto px-6">
              {items.map((i) => (
                <li key={i.id} className="flex gap-4 py-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt={i.title} className="h-20 w-20 rounded-xl border border-[#173D2B]/10 bg-white/60 object-contain p-2" />
                  <div className="flex flex-1 flex-col">
                    <p className="text-[11px] capitalize tracking-wide text-[#173D2B]/60">{prettyCategory(i.category)}</p>
                    <p className="font-serif leading-snug">{i.title}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 rounded-full border border-[#173D2B]/25 px-2 py-0.5 text-sm">
                        <button type="button" aria-label="Quitar uno" onClick={() => setQty(i.id, i.qty - 1)} className="px-1">−</button>
                        <span className="min-w-4 text-center">{i.qty}</span>
                        <button type="button" aria-label="Agregar uno" onClick={() => setQty(i.id, i.qty + 1)} className="px-1">+</button>
                      </div>
                      <p className="font-serif">{formatPrice(i.price * i.qty)}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => removeItem(i.id)} aria-label={`Quitar ${i.title}`} className="self-start text-xs text-[#173D2B]/50 hover:text-[#173D2B]">
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#173D2B]/10 px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm tracking-wide text-[#173D2B]/70">Total</span>
                <span className="font-serif text-2xl">{formatPrice(total)}</span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-4 w-full rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90"
              >
                {user ? "Finalizar pedido" : "Ingresar para finalizar"}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
