import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import CustomerManagement from "./pages/CustomerManagement";
import VehicleManagement from "./pages/VehicleManagement";
import JobCardManagement from "./pages/JobCardManagement";
import ComingSoon from "./pages/ComingSoon";
import ScanQR from "./pages/ScanQR";
import JobCardDetailView from "./pages/JobCardDetailView";

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomerManagement />} />
          <Route path="/vehicles" element={<VehicleManagement />} />
          <Route path="/job-cards" element={<JobCardManagement />} />
          <Route path="/scan" element={<ScanQR />} />
          <Route path="/job-cards/view/:id" element={<JobCardDetailView />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
    </div>
  );
}
