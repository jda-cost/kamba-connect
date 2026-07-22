import { createContext, useContext, useState, type ReactNode } from "react";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "tourist" | "guide";
  avatar?: string;
};

type AuthCtx = {
  user: AuthUser | null;
  login: (email: string, _password: string) => Promise<AuthUser>;
  register: (name: string, email: string, _password: string) => Promise<AuthUser>;
  logout: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = async (email: string) => {
    // MOCK — no real auth. Simulates admin-created guide login by email.
    const isGuide = email.toLowerCase().includes("guia") || email.toLowerCase().includes("guide");
    const u: AuthUser = {
      id: isGuide ? "g-1" : "t-1",
      name: isGuide ? "João Kalunga" : "Turista Demo",
      email,
      role: isGuide ? "guide" : "tourist",
    };
    setUser(u);
    return u;
  };

  const register = async (name: string, email: string) => {
    const u: AuthUser = { id: "t-" + Date.now(), name, email, role: "tourist" };
    setUser(u);
    return u;
  };

  const logout = () => setUser(null);

  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
