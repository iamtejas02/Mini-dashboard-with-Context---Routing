import React, { useContext, useEffect, useState } from "react";
import { UserPreferencesContext } from "../context/UserPreferencesContext";

function OverviewPage() {
  const { username, theme, toggleTheme } = useContext(UserPreferencesContext);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications([
        "Welcome to your dashboard!",
        "Your profile is up to date.",
      ]);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h1>Overview</h1>
      <p>Hello, {username}!</p>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>

      <h2>Notifications</h2>
      {loading ? (
        <p>Loading...</p>
      ) : notifications.length === 0 ? (
        <p>No notifications.</p>
      ) : (
        <ul>
          {notifications.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OverviewPage;
