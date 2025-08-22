import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
  username: string | null;
};

const AuthContext = createContext<AuthContextType | null>(null);

// Helpers to create/parse a fake JWT (header.payload.signature), signature is not real
const b64 = (obj: unknown) => btoa(JSON.stringify(obj));
const unb64 = <T,>(str: string): T => JSON.parse(atob(str));

function createFakeJWT(username: string, ttlMinutes = 60) {
  const header = { alg: "none", typ: "JWT" };
  const exp = Math.floor(Date.now() / 1000) + ttlMinutes * 60;
  const payload = { username, exp };
  return `${b64(header)}.${b64(payload)}.`; // trailing dot for fake signature
}

function parseFakeJWT(token: string): { username: string; exp: number } | null {
  try {
    const [h, p] = token.split(".");
    if (!h || !p) return null;
    const payload = unb64<{ username: string; exp: number }>(p);
    return payload;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );

  const payload = useMemo(() => (token ? parseFakeJWT(token) : null), [token]);
  const username = payload?.username ?? null;
  const isExpired = payload ? payload.exp * 1000 <= Date.now() : true;
  const isAuthenticated = !!token && !!payload && !isExpired;

  useEffect(() => {
    if (!token) return;
    if (!isAuthenticated) {
      localStorage.removeItem("token");
      setToken(null);
    }
  }, [token, isAuthenticated]);

  const login = (uname: string) => {
    const t = createFakeJWT(uname);
    localStorage.setItem("token", t);
    setToken(t);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, isAuthenticated, login, logout, username }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
