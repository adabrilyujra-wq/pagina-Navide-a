"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { useAuth } from "./AuthProvider";
import { formatPrice, prettyCategory } from "@/lib/format";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, removeItem, checkout } = useCart();
  const { user } = useAuth();
  const [done, setDone] = useState<string | null>(null);
  const [showGuest, setShowGuest] = useState(false);
  const [gName, setGName] = useState("");
  const [gEmail, setGEmail] = useState("");
  const [guestError, setGuestError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen) setDone(null);
  }, [isOpen]);

  const handleCheckout = async () => {
    if (user) {
      setShowGuest(false);
      const result = await checkout({ name: user.name, email: user.email });
      if (result.order) setDone(result.order.id);
      return;
    }
    setShowGuest(true);
  };

  const handleGuestCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuestError("");
    if (!gName.trim()) {
      setGuestError("Escribe tu nombre.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(gEmail.trim())) {
      setGuestError("Correo no válido.");
      return;
    }
    const result = await checkout({ name: gName.trim(), email: gEmail.trim() });
    if (result.order) setDone(result.order.id);
    else setGuestError("No se pudo registrar la compra. Intenta de nuevo.");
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
        ) : showGuest ? (
          <div className="flex-1 px-8 pb-8">
            <h3 className="font-serif text-2xl mb-2">Datos para la factura</h3>
            <p className="mb-6 text-sm text-[#173D2B]/70">
              Ingresa tu nombre y correo para recibir la factura de tu compra.
            </p>
            <form onSubmit={handleGuestCheckout} className="space-y-3">
              <input
                className="w-full rounded-xl border border-[#173D2B]/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[#173D2B]"
                placeholder="Nombre completo"
                value={gName}
                onChange={(e) => setGName(e.target.value)}
                autoComplete="name"
                required
              />
              <input
                className="w-full rounded-xl border border-[#173D2B]/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[#173D2B]"
                type="email"
                placeholder="Correo electrónico"
                value={gEmail}
                onChange={(e) => setGEmail(e.target.value)}
                autoComplete="email"
                required
              />
              {guestError && <p role="alert" className="text-sm text-red-700">{guestError}</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90"
              >
                Confirmar compra
              </button>
              <button
                type="button"
                onClick={() => setShowGuest(false)}
                className="mt-3 text-xs underline decoration-[#E5ABBC] decoration-2 underline-offset-8"
              >
                ¿Ya tienes cuenta? Ingresar
              </button>
            </form>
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
                {user ? "Finalizar pedido" : "Ingresar datos para comprar"}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
