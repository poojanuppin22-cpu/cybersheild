import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Monitoring from "./pages/Monitoring";
import ThreatAnalysis from "./pages/ThreatAnalysis";
import Reports from "./pages/Reports";
import History from "./pages/History";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/monitoring" element={<Monitoring />} />

        <Route path="/threat-analysis" element={<ThreatAnalysis />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/history" element={<History />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
