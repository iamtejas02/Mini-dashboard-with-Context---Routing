import React from "react";
import { Routes, Route, Link } from "react-router"; 
import SettingsPage from "./components/SettingsPage";
import OverviewPage from "./components/OverViewPage";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Overview</Link> | <Link to="/settings">Settings</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/settings" element={<SettingsPage/>} />
      </Routes>
    </div>
  );
}

export default App;
