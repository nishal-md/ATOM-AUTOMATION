"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  businessName: string;
  email: string;
}

export interface WabaConnection {
  isConnected: boolean;
  phoneNumber: string;
  wabaName: string;
  lastSync: string;
  activePermissionsCount: number;
  status: "Active" | "Inactive" | "Connecting" | "Error";
}

export interface ActivityLog {
  id: string;
  type: "success" | "warning" | "error";
  title: string;
  desc: string;
  time: string;
}

export interface AutomationsState {
  renewal: boolean;
  appointment: boolean;
  booking: boolean;
  notification: boolean;
  followup: boolean;
  workflow: boolean;
}

interface AppContextType {
  isAuthenticated: boolean;
  user: User | null;
  wabaConnection: WabaConnection;
  logs: ActivityLog[];
  automations: AutomationsState;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (businessName: string, email: string, password?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  connectWaba: (phoneNumber: string, wabaName: string) => Promise<void>;
  disconnectWaba: () => void;
  toggleAutomation: (key: keyof AutomationsState) => void;
  addLog: (type: "success" | "warning" | "error", title: string, desc: string) => void;
  updateProfile: (updates: Partial<User>) => void;
}

const defaultConnection: WabaConnection = {
  isConnected: false,
  phoneNumber: "",
  wabaName: "",
  lastSync: "",
  activePermissionsCount: 0,
  status: "Inactive",
};

const defaultLogs: ActivityLog[] = [
  { id: "1", type: "success", title: "Portal Profile Activated", desc: "Atom Automation account verification dashboard initiated.", time: "2 hours ago" },
  { id: "2", type: "success", title: "Security Keys Generated", desc: "Local token storage sandbox isolated successfully.", time: "2 hours ago" },
];

const defaultAutomations: AutomationsState = {
  renewal: true,
  appointment: true,
  booking: false,
  notification: true,
  followup: false,
  workflow: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [wabaConnection, setWabaConnection] = useState<WabaConnection>(defaultConnection);
  const [logs, setLogs] = useState<ActivityLog[]>(defaultLogs);
  const [automations, setAutomations] = useState<AutomationsState>(defaultAutomations);

  // Restore session on mount
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const { createClient } = await import("@/utils/supabase/client");
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          setIsAuthenticated(true);
          
          try {
            const userProfileRes = await fetch("/api/user");
            if (userProfileRes.ok) {
              const profile = await userProfileRes.json();
              const activeUser = {
                businessName: profile.data?.gym_name || "Bloom Wellness",
                email: session.user.email || "",
              };
              setUser(activeUser);
              try {
                localStorage.setItem("atom_user", JSON.stringify(activeUser));
              } catch {}
            }
          } catch (err) {
            console.error("Failed to restore user profile:", err);
          }
        }
      } catch (err) {
        console.error("Session restoration error:", err);
      }
    };

    try {
      const userStored = localStorage.getItem("atom_user");
      const connectionStored = localStorage.getItem("atom_connection");
      const logsStored = localStorage.getItem("atom_logs");
      const automationsStored = localStorage.getItem("atom_automations");

      if (userStored) {
        setUser(JSON.parse(userStored));
      }
      if (connectionStored) {
        setWabaConnection(JSON.parse(connectionStored));
      }
      if (logsStored) {
        setLogs(JSON.parse(logsStored));
      }
      if (automationsStored) {
        setAutomations(JSON.parse(automationsStored));
      }
    } catch (e) {
      console.warn("Storage restoration failed or blocked:", e);
    }

    restoreSession();
  }, []);

  const persist = (key: string, value: any) => {
    try {
      localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
    } catch (e) {
      console.warn("Storage write blocked:", e);
    }
  };

  const login = async (email: string, password?: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Login failed");
      }

      setIsAuthenticated(true);

      // Fetch user profile (which calls backend to get the gym details)
      const userProfileRes = await fetch("/api/user");
      let businessName = "Bloom Wellness";
      if (userProfileRes.ok) {
        const profile = await userProfileRes.json();
        businessName = profile.data?.gym_name || businessName;
      }

      const activeUser = {
        businessName,
        email,
      };
      setUser(activeUser);
      persist("atom_user", activeUser);

      // Set cookie as client-side fallback
      try {
        document.cookie = "atom_auth=true; path=/; max-age=86400; SameSite=Lax";
      } catch {}

      addLog("success", "User Session Started", `Logged in securely as ${activeUser.businessName}.`);
      return true;
    } catch (e: any) {
      console.error(e);
      addLog("error", "Login Failed", e.message || "Incorrect email or password.");
      throw e;
    }
  };

  const signup = async (businessName: string, email: string, password?: string) => {
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, business_name: businessName }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Signup failed");
      }

      addLog("success", "Account Registered", `Welcome to Atom Automation, ${businessName}!`);
      
      // Auto login after successful signup
      await login(email, password);
      return true;
    } catch (e: any) {
      console.error(e);
      addLog("error", "Registration Failed", e.message || "Signup failed.");
      throw e;
    }
  };

  const logout = async () => {
    setIsAuthenticated(false);
    setUser(null);
    setWabaConnection(defaultConnection);
    setLogs(defaultLogs);
    setAutomations(defaultAutomations);

    try {
      localStorage.removeItem("atom_user");
      localStorage.removeItem("atom_connection");
      localStorage.removeItem("atom_logs");
      localStorage.removeItem("atom_automations");
    } catch (e) {
      console.warn("Failed to clear local storage:", e);
    }

    try {
      document.cookie = "atom_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
    } catch {}

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("Failed to notify logout API:", e);
    }
  };

  const connectWaba = async (phoneNumber: string, wabaName: string) => {
    setWabaConnection({
      isConnected: true,
      phoneNumber,
      wabaName,
      lastSync: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      activePermissionsCount: 3,
      status: "Active",
    });
    const connObj = {
      isConnected: true,
      phoneNumber,
      wabaName,
      lastSync: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      activePermissionsCount: 3,
      status: "Active" as const,
    };
    persist("atom_connection", connObj);
    addLog(
      "success",
      "WhatsApp Connected",
      `WhatsApp Business account for ${wabaName} successfully linked.`
    );
  };

  const disconnectWaba = () => {
    setWabaConnection(defaultConnection);
    persist("atom_connection", defaultConnection);
    addLog(
      "warning",
      "WhatsApp Disconnected",
      "All credentials deleted and synchronization with WhatsApp Business API revoked."
    );
  };

  const toggleAutomation = (key: keyof AutomationsState) => {
    const nextVal = !automations[key];
    const newAuto = { ...automations, [key]: nextVal };
    setAutomations(newAuto);
    persist("atom_automations", newAuto);

    const labels: Record<keyof AutomationsState, string> = {
      renewal: "Membership Renewals",
      appointment: "Appointment Reminders",
      booking: "Booking Confirmations",
      notification: "Customer Notifications",
      followup: "Lead Follow-Ups",
      workflow: "Custom Workflows",
    };
    addLog(
      nextVal ? "success" : "warning",
      `${labels[key]} ${nextVal ? "Enabled" : "Disabled"}`,
      `The automation service for ${labels[key].toLowerCase()} was toggled ${nextVal ? "on" : "off"}.`
    );
  };

  const addLog = (type: "success" | "warning" | "error", title: string, desc: string) => {
    setLogs((prev) => {
      const newLogs = [
        {
          id: Date.now().toString(),
          type,
          title,
          desc,
          time: "Just now",
        },
        ...prev,
      ];
      const cappedLogs = newLogs.slice(0, 50); // Cap logs array to prevent storage quota limits
      persist("atom_logs", cappedLogs);
      return cappedLogs;
    });
  };

  const updateProfile = (updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      persist("atom_user", updated);
      return updated;
    });
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        wabaConnection,
        logs,
        automations,
        login,
        signup,
        logout,
        connectWaba,
        disconnectWaba,
        toggleAutomation,
        addLog,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
