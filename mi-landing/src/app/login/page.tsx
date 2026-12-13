"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const { user, ready, login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/dashboard");
  }, [ready, user, router]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const err = mode === "login" ? await login(email, password) : await register(name, email, password);
    setBusy(false);
    if (err) setError(err);
    else router.replace("/dashboard");
  };

  const input =
    "w-full rounded-xl border border-[#173D2B]/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[#173D2B]";

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-16">
        <Logo className="h-24 w-20" />
        <h1 className="mt-6 font-serif text-3xl">{mode === "login" ? "Bienvenido de vuelta" : "Crea tu cuenta"}</h1>
        <p className="mt-2 text-center text-sm text-[#173D2B]/70">
          {mode === "login" ? "Ingresa para ver tu panel y tus pedidos." : "Guarda tus pedidos y sigue tu cultivo."}
        </p>

        <form onSubmit={onSubmit} className="mt-8 w-full space-y-4">
          {mode === "register" && (
            <input className={input} placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          )}
          <input className={input} type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          <input
            className={input}
            type="password"
            placeholder="Contraseña (mínimo 6 caracteres)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
          />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90 disabled:opacity-60"
          >
            {busy ? "Un momento…" : mode === "login" ? "Ingresar" : "Crear cuenta"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError(null);
          }}
          className="mt-6 text-sm underline decoration-[#E5ABBC] decoration-2 underline-offset-8"
        >
          {mode === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Ingresa"}
        </button>
        <Link href="/" className="mt-4 text-xs text-[#173D2B]/60">← Volver a la tienda</Link>
      </main>
    </div>
  );
}
