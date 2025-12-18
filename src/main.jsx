// index.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { UserPreferencesProvider } from "./context/UserPreferencesProvider";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <UserPreferencesProvider>
      <App />
    </UserPreferencesProvider>
  </BrowserRouter>
);
