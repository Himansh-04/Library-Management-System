import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import MembersPage from "./pages/MembersPage.jsx";
import MembersListPage from "./pages/MembersListPage.jsx"; // New page
import PaymentPage from "./pages/PaymentPage.jsx";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/members" element={<MembersPage />} /> {/* Add / Edit members */}
        <Route path="/members-list" element={<MembersListPage />} /> {/* Members expiry view */}
        <Route path="/payments" element={<PaymentPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
