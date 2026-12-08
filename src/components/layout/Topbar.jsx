import { MdNotifications, MdMenu } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';

const PAGE_TITLES = {
  '/admin':                    'Dashboard',
  '/admin/users':              'Manage Users & Roles',
  '/admin/verify':             'Verify Beneficiaries',
  '/admin/donations':          'Donation Log',
  '/admin/releases':           'Relief Releases',
  '/admin/reports':            'Reports & Analytics',
  '/encoder':                  'Encoder Dashboard',
  '/encoder/register':         'Register Beneficiary Household',
  '/encoder/log-donation':     'Log Donation',
  '/encoder/release':          'Record Relief Release',
  '/encoder/beneficiaries':    'Beneficiary List',
  '/donor':                    'Donor Dashboard',
  '/donor/log-donation':       'Log My Donation',
  '/donor/my-donations':       'My Donations',
  '/donor/reports':            'Reports',
  '/beneficiary':              'My Dashboard',
  '/beneficiary/profile':      'My Profile',
  '/beneficiary/status':       'My Status',
  '/beneficiary/history':      'Claim History',
  '/beneficiary/qr':           'My QR / ID',
};

export default function Topbar() {
  const { user } = useAuth();
  const path = window.location.pathname;
  const title = PAGE_TITLES[path] || 'CabuyaoPantryLink';

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <MdNotifications className="text-gray-500 text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0)}
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name}</span>
        </div>
      </div>
    </header>
  );
}
