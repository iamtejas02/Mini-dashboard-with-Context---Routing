import { useState } from "react";
import { UserPreferencesContext } from "./UserPreferencesContext";

export function UserPreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [username, setUsername] = useState("Guest");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = {
    theme,
    username,
    setUsername,
    toggleTheme,
  };

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}
