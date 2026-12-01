"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { apiRequest } from "./api";

export interface UserProfile {
  bio?: string;
  diet_preference?: string;
  dietary_restrictions?: string[];
  dislikes?: string[];
  available_equipment?: string[];
  city?: string;
  preferred_language?: string;
  health_data_consent?: boolean;
}

export interface User {
  user_id: string;
  email: string;
  full_name: string;
  username?: string;
  account_tier: string;
  is_verified: boolean;
  avatar_url?: string;
  profile?: UserProfile;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
  isAdmin: boolean;
  isCreator: boolean;
  isBusiness: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: true,
  login: () => {},
  logout: () => {},
  refreshUser: async () => {},
  isAdmin: false,
  isCreator: false,
  isBusiness: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const storedToken = localStorage.getItem("epicho_token");
      if (storedToken) {
        setToken(storedToken);
        const me = await apiRequest<User>("/auth/me");
        setUser(me);
      } else {
        setUser(null);
        setToken(null);
      }
    } catch {
      localStorage.removeItem("epicho_token");
      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem("epicho_token", newToken);
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("epicho_token");
    setToken(null);
    setUser(null);
  };

  const tier = (user?.account_tier || "").toLowerCase();
  const isAdmin = tier === "admin" || tier === "super_admin";
  const isCreator = tier === "creator" || isAdmin;
  const isBusiness = tier === "business" || isAdmin;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        refreshUser,
        isAdmin,
        isCreator,
        isBusiness,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
