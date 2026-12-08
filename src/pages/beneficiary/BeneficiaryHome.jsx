import { MdVerified, MdHistory, MdWarning, MdHome, MdPeople } from 'react-icons/md';
import { FaQrcode } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockBeneficiaries, mockReleases } from '../../data/mockData';
import Badge from '../../components/common/Badge';

export default function BeneficiaryHome() {
  const { user } = useAuth();

  // Find this user's household (demo: use first verified HH for HH role)
  const myHH = mockBeneficiaries.find(b => b.id === user?.householdId) || mockBeneficiaries[0];
  const myReleases = mockReleases.filter(r => r.householdId === myHH.id);

  const isVerified = myHH.status === 'Verified';

  return (
    <div className="space-y-5">
      {/* Status banner */}
      {!isVerified ? (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 flex items-start gap-4">
          <MdWarning className="text-amber-500 text-3xl flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-800">Verification Pending</h3>
            <p className="text-sm text-amber-700 mt-1">
              Your household is registered but not yet verified. A Relief Coordinator will
              review your residency documents. You will be notified once verified.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-5 flex items-start gap-4">
          <MdVerified className="text-green-600 text-3xl flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-green-800">Household Verified ✓</h3>
            <p className="text-sm text-green-700 mt-1">
              Your household is verified and eligible to receive relief assistance at distribution drives.
            </p>
          </div>
        </div>
      )}

      {/* Household card */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-800 text-base">{myHH.head}</h3>
            <p className="text-sm text-gray-500">{myHH.barangay} · {myHH.members} members</p>
          </div>
          <Badge status={myHH.status} />
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-0.5">Household ID</p>
            <p className="font-mono font-bold text-blue-700 text-xs">{myHH.id}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-0.5">Registered</p>
            <p className="font-semibold text-gray-800 text-xs">{myHH.registered}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {myHH.vulnerability.map(v => (
            <span key={v} className="text-xs bg-blue-50 text-blue-700 rounded-full px-2 py-0.5">{v}</span>
          ))}
        </div>
      </div>

      {/* Quick nav */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { to: '/beneficiary/status',  icon: MdVerified,  label: 'My Status',    color: 'text-green-600',  bg: 'hover:bg-green-50 hover:border-green-200' },
          { to: '/beneficiary/history', icon: MdHistory,   label: 'Claim History',color: 'text-blue-600',   bg: 'hover:bg-blue-50 hover:border-blue-200'   },
          { to: '/beneficiary/qr',      icon: FaQrcode,    label: 'My QR / ID',   color: 'text-purple-600', bg: 'hover:bg-purple-50 hover:border-purple-200'},
          { to: '/beneficiary/profile', icon: MdPeople,    label: 'My Profile',   color: 'text-amber-600',  bg: 'hover:bg-amber-50 hover:border-amber-200'  },
        ].map(item => (
          <Link key={item.to} to={item.to}
            className={`card flex flex-col items-center gap-2 py-5 transition-colors cursor-pointer ${item.bg}`}>
            <item.icon className={`text-3xl ${item.color}`} />
            <span className="text-sm font-semibold text-gray-700">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Recent claims */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Recent Relief Claims</h3>
          <Link to="/beneficiary/history" className="text-xs text-blue-600 hover:underline">View all →</Link>
        </div>
        {myReleases.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6">No claims yet.</p>
        ) : (
          <div className="space-y-2">
            {myReleases.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2.5">
                <div>
                  <p className="text-sm font-medium text-gray-800">{r.drive}</p>
                  <p className="text-xs text-gray-500">{r.date} · {r.id}</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5 font-medium">Received</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
