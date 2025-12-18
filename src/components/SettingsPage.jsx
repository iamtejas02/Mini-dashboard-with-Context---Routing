import React, { useContext } from "react";
import { UserPreferencesContext } from "../context/UserPreferencesContext";


function SettingsPage() {
  const { username, setUsername, theme } = useContext(UserPreferencesContext);

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  return (
    <div>
      <h1>Settings</h1>

      <div>
        <label>
          Username:{" "}
          <input
            type="text"
            value={username}
            onChange={handleChange}
            placeholder="Enter username"
          />
        </label>
      </div>

      <p>
        Preview as {username} · Theme: {theme}
      </p>
    </div>
  );
}

export default SettingsPage;
