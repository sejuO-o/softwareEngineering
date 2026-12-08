import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// ── Layouts ────────────────────────────────────────────────────────────────
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute  from './components/common/ProtectedRoute';

// ── Auth ───────────────────────────────────────────────────────────────────
import Login    from './pages/auth/Login';
import Register from './pages/auth/Register';

// ── Admin ──────────────────────────────────────────────────────────────────
import AdminDashboard      from './pages/admin/AdminDashboard';
import ManageUsers         from './pages/admin/ManageUsers';
import VerifyBeneficiaries from './pages/admin/VerifyBeneficiaries';
import AdminDonations      from './pages/admin/AdminDonations';
import AdminReleases       from './pages/admin/AdminReleases';
import Reports             from './pages/admin/Reports';

// ── Encoder ────────────────────────────────────────────────────────────────
import EncoderDashboard  from './pages/encoder/EncoderDashboard';
import RegisterHousehold from './pages/encoder/RegisterHousehold';
import LogDonation       from './pages/encoder/LogDonation';
import RecordRelease     from './pages/encoder/RecordRelease';
import BeneficiaryList   from './pages/encoder/BeneficiaryList';

// ── Donor ──────────────────────────────────────────────────────────────────
import DonorDashboard    from './pages/donor/DonorDashboard';
import DonorLogDonation  from './pages/donor/DonorLogDonation';
import MyDonations       from './pages/donor/MyDonations';
import DonorReports      from './pages/donor/DonorReports';

// ── Beneficiary ────────────────────────────────────────────────────────────
import BeneficiaryHome from './pages/beneficiary/BeneficiaryHome';
import MyProfile       from './pages/beneficiary/MyProfile';
import MyStatus        from './pages/beneficiary/MyStatus';
import ClaimHistory    from './pages/beneficiary/ClaimHistory';
import MyQR            from './pages/beneficiary/MyQR';

// ── Root redirect ──────────────────────────────────────────────────────────
const ROLE_HOME = {
  admin:       '/admin',
  encoder:     '/encoder',
  donor:       '/donor',
  beneficiary: '/beneficiary',
};

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_HOME[user.role] || '/login'} replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/"         element={<RootRedirect />} />

      {/* ── ADMIN ── */}
      <Route element={<ProtectedRoute role="admin"><DashboardLayout /></ProtectedRoute>}>
        <Route path="/admin"              element={<AdminDashboard />} />
        <Route path="/admin/users"        element={<ManageUsers />} />
        <Route path="/admin/verify"       element={<VerifyBeneficiaries />} />
        <Route path="/admin/donations"    element={<AdminDonations />} />
        <Route path="/admin/releases"     element={<AdminReleases />} />
        <Route path="/admin/reports"      element={<Reports />} />
      </Route>

      {/* ── ENCODER ── */}
      <Route element={<ProtectedRoute role="encoder"><DashboardLayout /></ProtectedRoute>}>
        <Route path="/encoder"                   element={<EncoderDashboard />} />
        <Route path="/encoder/register"          element={<RegisterHousehold />} />
        <Route path="/encoder/log-donation"      element={<LogDonation />} />
        <Route path="/encoder/release"           element={<RecordRelease />} />
        <Route path="/encoder/beneficiaries"     element={<BeneficiaryList />} />
      </Route>

      {/* ── DONOR ── */}
      <Route element={<ProtectedRoute role="donor"><DashboardLayout /></ProtectedRoute>}>
        <Route path="/donor"              element={<DonorDashboard />} />
        <Route path="/donor/log-donation" element={<DonorLogDonation />} />
        <Route path="/donor/my-donations" element={<MyDonations />} />
        <Route path="/donor/reports"      element={<DonorReports />} />
      </Route>

      {/* ── BENEFICIARY ── */}
      <Route element={<ProtectedRoute role="beneficiary"><DashboardLayout /></ProtectedRoute>}>
        <Route path="/beneficiary"         element={<BeneficiaryHome />} />
        <Route path="/beneficiary/profile" element={<MyProfile />} />
        <Route path="/beneficiary/status"  element={<MyStatus />} />
        <Route path="/beneficiary/history" element={<ClaimHistory />} />
        <Route path="/beneficiary/qr"      element={<MyQR />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
