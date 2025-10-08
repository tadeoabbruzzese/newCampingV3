import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  // ← NUEVO: Helper para requests protegidas (envía cookies automáticamente)
  protectedRequest: <T>(url: string, options?: RequestInit) => Promise<T>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // ← NUEVO: Función para chequear auth via backend (usa cookie)
  const checkAuth = async (): Promise<boolean> => {
    try {
      const res = await fetch("http://localhost:4000/api/check-auth", {
        method: "GET",
        credentials: 'include',  // ← Clave: Envía cookies
      });

      if (res.ok) {
        console.log("Auth chequeada exitosamente via cookie");  // Debug
        return true;
      } else if (res.status === 403) {
        console.log("Cookie inválida o expirada");
        return false;
      }
      return false;
    } catch (err) {
      console.error("Error chequeando auth:", err);
      return false;
    }
  };

  useEffect(() => {
    // ← NUEVO: Al inicializar, chequea auth via backend (no localStorage)
    checkAuth().then((valid) => {
      setIsAuthenticated(valid);
    });
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    console.log("Intentando login con:", { username, password });
    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: 'include',  // ← NUEVO: Envía/recibe cookies
      });

      console.log("Response status:", res.status);

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error("Error del servidor:", errorData);
        return false;
      }

      const data = await res.json();
      console.log("Login exitoso - Cookie seteada");  // No hay token en data
      setIsAuthenticated(true);  // Setea basado en éxito (cookie ya está)
      return true;
    } catch (err) {
      console.error("Login error", err);
      return false;
    }
  };

  const logout = async () => {
    try {
      // ← NUEVO: Llama al backend para borrar cookie
      await fetch("http://localhost:4000/api/logout", {
        method: "POST",
        credentials: 'include',
      });
    } catch (err) {
      console.error("Error en logout:", err);  // Ignora si falla
    }
    setIsAuthenticated(false);
    console.log("Logout ejecutado - Cookie borrada");
  };

  // ← NUEVO: Helper para requests protegidas (envía cookies, no headers)
  const protectedRequest = async function <T>(url: string, options: RequestInit = {}): Promise<T> {
  const config: RequestInit = {
    ...options,
      credentials: 'include',  // ← Clave: Envía cookies para auth
    };

    const res = await fetch(`http://localhost:4000${url}`, config);

    if (res.status === 403) {
      console.log("Sesión expirada, haciendo logout...");
      logout();
      throw new Error("Sesión expirada. Por favor, inicia sesión de nuevo.");
    }

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Error en request protegida");
    }

    return res.json() as Promise<T>;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, protectedRequest }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
