"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";
import { useAuth } from "@/components/AuthProvider";

export default function AdminLoginPage() {
  const { user, ready, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/admin");
  }, [ready, user, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const err = await login(email, password);
    setBusy(false);
    if (err) setError(err);
    else router.replace("/admin");
  };

  const input = "w-full rounded-xl border border-[#173D2B]/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[#173D2B]";

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
        <Navbar />
        <main className="mx-auto flex max-w-md flex-col items-center px-6 py-16">
          <Logo className="h-24 w-20" />
          <h1 className="mt-6 font-serif text-3xl">Panel de Administración</h1>
          <p className="mt-2 text-center text-sm text-[#173D2B]/70">Ingresa tus credenciales de administrador.</p>
          <form onSubmit={onSubmit} className="mt-8 w-full space-y-4">
            <input className={input} type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            <input className={input} type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90 disabled:opacity-60">
              {busy ? "Un momento…" : "Ingresar"}
            </button>
          </form>
          <Link href="/" className="mt-4 text-xs text-[#173D2B]/60">← Volver a la tienda</Link>
        </main>
      </div>
    );
  }

  // Si ya hay user (lista blanca admin), redirigir
  return router.replace("/admin");
}