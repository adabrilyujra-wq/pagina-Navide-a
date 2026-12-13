"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { useAuth } from "./AuthProvider";

const links = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#tu-primera-planta", label: "Tu Primera Planta" },
  { href: "/#guia", label: "Guía de cultivo" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const { user, ready } = useAuth();
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#173D2B]/10 bg-[#F8F3EA]/85 text-[#173D2B] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="AgroClick, inicio">
          <Logo className="h-10 w-9" />
          <span className="font-serif text-lg font-semibold tracking-[0.25em]">
            AGRO<span className="text-[#E5ABBC]">CLICK</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-10 text-sm tracking-wide md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="border-b border-transparent pb-0.5 transition hover:border-[#E5ABBC]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {ready && user ? (
            <Link
              href="/dashboard"
              className="hidden rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA] sm:inline-block"
            >
              Mi panel
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA] sm:inline-block"
            >
              Ingresar
            </Link>
          )}

          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir carrito, ${count} productos`}
            className="relative rounded-full border border-[#173D2B] p-2.5 transition hover:bg-[#173D2B] hover:text-[#F8F3EA]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
              <circle cx="9.5" cy="20" r="1.2" />
              <circle cx="17" cy="20" r="1.2" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E5ABBC] px-1 text-[11px] font-semibold text-[#173D2B]">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            className="rounded-full border border-[#173D2B]/30 p-2.5 md:hidden"
            onClick={() => setMenu((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={menu}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      {menu && (
        <div className="border-t border-[#173D2B]/10 px-6 pb-4 md:hidden">
          <ul className="flex flex-col gap-3 pt-4 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenu(false)}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href={user ? "/dashboard" : "/login"} onClick={() => setMenu(false)} className="font-medium">
                {user ? "Mi panel" : "Ingresar"}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
