import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  MdDashboard, MdPeople, MdVerified, MdVolunteerActivism,
  MdLocalShipping, MdBarChart, MdManageAccounts, MdHistory,
  MdCardGiftcard, MdLogout, MdHome,
} from 'react-icons/md';
import { FaBoxOpen, FaQrcode } from 'react-icons/fa';

const NAV = {
  admin: [
    { to: '/admin',           label: 'Dashboard',        icon: MdDashboard },
    { to: '/admin/users',     label: 'Manage Users',     icon: MdManageAccounts },
    { to: '/admin/verify',    label: 'Verify Beneficiaries', icon: MdVerified },
    { to: '/admin/donations', label: 'Donation Log',     icon: MdCardGiftcard },
    { to: '/admin/releases',  label: 'Relief Releases',  icon: MdLocalShipping },
    { to: '/admin/reports',   label: 'Reports & Analytics', icon: MdBarChart },
  ],
  encoder: [
    { to: '/encoder',              label: 'Dashboard',         icon: MdDashboard },
    { to: '/encoder/register',     label: 'Register Household',icon: MdPeople },
    { to: '/encoder/log-donation', label: 'Log Donation',      icon: MdCardGiftcard },
    { to: '/encoder/release',      label: 'Record Release',    icon: MdLocalShipping },
    { to: '/encoder/beneficiaries',label: 'Beneficiary List',  icon: FaBoxOpen },
  ],
  donor: [
    { to: '/donor',              label: 'Dashboard',       icon: MdDashboard },
    { to: '/donor/log-donation', label: 'Log My Donation', icon: MdCardGiftcard },
    { to: '/donor/my-donations', label: 'My Donations',    icon: MdHistory },
    { to: '/donor/reports',      label: 'Reports',         icon: MdBarChart },
  ],
  beneficiary: [
    { to: '/beneficiary',         label: 'My Dashboard', icon: MdHome },
    { to: '/beneficiary/profile', label: 'My Profile',   icon: MdPeople },
    { to: '/beneficiary/status',  label: 'My Status',    icon: MdVerified },
    { to: '/beneficiary/history', label: 'Claim History',icon: MdHistory },
    { to: '/beneficiary/qr',      label: 'My QR / ID',   icon: FaQrcode },
  ],
};

const ROLE_LABELS = {
  admin:       'Administrator',
  encoder:     'Encoder / Volunteer',
  donor:       'Donor',
  beneficiary: 'Household Beneficiary',
};

const ROLE_COLORS = {
  admin:       'from-blue-900 to-blue-800',
  encoder:     'from-green-900 to-green-800',
  donor:       'from-amber-900 to-amber-800',
  beneficiary: 'from-purple-900 to-purple-800',
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = NAV[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`w-64 min-h-screen bg-gradient-to-b ${ROLE_COLORS[user?.role]} flex flex-col`}>
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <MdVolunteerActivism className="text-blue-800 text-lg" />
          </div>
          <span className="text-white font-bold text-sm leading-tight">CabuyaoPantryLink</span>
        </div>
        <p className="text-white/50 text-xs pl-10">I.H.E.L.P. Cabuyao</p>
      </div>

      {/* User info */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-white/60 text-xs truncate">{ROLE_LABELS[user?.role]}</p>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/admin' || to === '/encoder' || to === '/donor' || to === '/beneficiary'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`
            }
          >
            <Icon className="text-lg flex-shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="sidebar-link sidebar-link-inactive w-full"
        >
          <MdLogout className="text-lg" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
