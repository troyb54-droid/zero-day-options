import { Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import Cockpit from "./screens/Cockpit";
import StageTicket from "./screens/StageTicket";
import LivePosition from "./screens/LivePosition";
import ClosedJournal from "./screens/ClosedJournal";
import History from "./screens/History";
import Settings from "./screens/Settings";

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Cockpit />} />
        <Route path="/stage" element={<StageTicket />} />
        <Route path="/live" element={<LivePosition />} />
        <Route path="/closed" element={<ClosedJournal />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
