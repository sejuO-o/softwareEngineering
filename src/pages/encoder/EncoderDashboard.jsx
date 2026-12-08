import { MdPeople, MdVerified, MdCardGiftcard, MdLocalShipping } from 'react-icons/md';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import { mockBeneficiaries, mockDonations, mockReleases, mockStats } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function EncoderDashboard() {
  const { user } = useAuth();

  const myReleases = mockReleases.slice(-3).reverse();
  const pendingVerification = mockBeneficiaries.filter(b => b.status === 'Unverified');

  const quickActions = [
    { label: 'Register Household', to: '/encoder/register',     color: 'bg-blue-700 hover:bg-blue-800' },
    { label: 'Log Donation',       to: '/encoder/log-donation', color: 'bg-amber-600 hover:bg-amber-700' },
    { label: 'Record Release',     to: '/encoder/release',      color: 'bg-green-700 hover:bg-green-800' },
    { label: 'View Beneficiaries', to: '/encoder/beneficiaries',color: 'bg-purple-700 hover:bg-purple-800' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 rounded-2xl p-6 text-white">
        <h2 className="text-xl font-bold mb-1">Welcome back, {user?.name}! 👋</h2>
        <p className="text-green-200 text-sm">
          {pendingVerification.length > 0
            ? `${pendingVerification.length} households pending document submission.`
            : 'All households are up to date.'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Registered HH"   value={mockStats.totalBeneficiaries}  icon={MdPeople}        color="blue"   />
        <StatCard label="Verified"        value={mockStats.verifiedHouseholds}  icon={MdVerified}      color="green"  />
        <StatCard label="Donations Logged" value={mockStats.totalDonations}     icon={MdCardGiftcard}  color="amber"  />
        <StatCard label="Releases Recorded" value={mockStats.totalReleases}     icon={MdLocalShipping} color="purple" />
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(a => (
            <Link key={a.to} to={a.to}
              className={`${a.color} text-white rounded-xl p-4 text-sm font-semibold text-center transition-colors`}>
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Recent releases */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">My Recent Releases</h3>
          <Link to="/encoder/release" className="text-xs text-blue-600 hover:underline">Record new →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-th">ID</th>
                <th className="table-th">Household Head</th>
                <th className="table-th">Barangay</th>
                <th className="table-th">Drive</th>
                <th className="table-th">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {myReleases.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="table-td font-mono text-xs text-gray-500">{r.id}</td>
                  <td className="table-td font-medium">{r.householdHead}</td>
                  <td className="table-td text-gray-500">{r.barangay}</td>
                  <td className="table-td text-xs text-gray-500">{r.drive}</td>
                  <td className="table-td text-xs text-gray-500">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending households */}
      {pendingVerification.length > 0 && (
        <div className="card border-l-4 border-l-amber-400">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Unverified Households ({pendingVerification.length})
          </h3>
          <div className="space-y-2">
            {pendingVerification.map(b => (
              <div key={b.id} className="flex items-center justify-between bg-amber-50 rounded-lg px-3 py-2">
                <div>
                  <p className="text-sm font-medium text-gray-800">{b.head}</p>
                  <p className="text-xs text-gray-500">{b.barangay} · {b.id}</p>
                </div>
                <Badge status={b.status} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
