"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@/lib/types";

type StoredUser = User & { passHash: string };

type AuthContextValue = {
  user: User | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  register: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const USERS_KEY = "agroclick:users";
const SESSION_KEY = "agroclick:session";

async function hash(text: string) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return btoa(text);
  }
}

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]") as StoredUser[];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      /* ignorar */
    }
    setReady(true);
  }, []);

  const persistSession = (u: User | null) => {
    setUser(u);
    try {
      if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignorar */
    }
  };

  const register = useCallback(async (name: string, email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim()) return "Escribe tu nombre.";
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return "Correo no válido.";
    if (password.length < 6) return "La contraseña debe tener al menos 6 caracteres.";
    const users = readUsers();
    if (users.some((u) => u.email === cleanEmail)) return "Ya existe una cuenta con ese correo.";
    const passHash = await hash(password);
    const newUser: StoredUser = { name: name.trim(), email: cleanEmail, passHash };
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    } catch {
      return "No se pudo guardar la cuenta en este navegador.";
    }
    persistSession({ name: newUser.name, email: newUser.email });
    return null;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const found = readUsers().find((u) => u.email === cleanEmail);
    if (!found || found.passHash !== (await hash(password))) return "Correo o contraseña incorrectos.";
    persistSession({ name: found.name, email: found.email });
    return null;
  }, []);

  const logout = useCallback(() => persistSession(null), []);

  const value = useMemo(() => ({ user, ready, login, register, logout }), [user, ready, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
}
