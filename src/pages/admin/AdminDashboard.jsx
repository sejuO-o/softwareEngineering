import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import {
  MdPeople, MdVerified, MdCardGiftcard, MdLocalShipping,
  MdBarChart, MdWarning, MdCheckCircle,
} from 'react-icons/md';
import { FaBoxOpen } from 'react-icons/fa';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  mockStats, donationTrendData, categoryDistributionData,
  mockBeneficiaries, mockDonations, mockReleases, CHART_COLORS,
} from '../../data/mockData';

export default function AdminDashboard() {
  const recentBeneficiaries = [...mockBeneficiaries].sort((a,b) => b.id.localeCompare(a.id)).slice(0, 5);
  const recentReleases = mockReleases.slice(-4).reverse();

  return (
    <div className="space-y-6">
      {/* Alert banner */}
      {mockStats.pendingVerification > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 flex items-center gap-3">
          <MdWarning className="text-amber-500 text-xl flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>{mockStats.pendingVerification} households</strong> are awaiting beneficiary verification.{' '}
            <a href="/admin/verify" className="underline font-medium">Review now →</a>
          </p>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Households"    value={mockStats.totalBeneficiaries}    icon={MdPeople}        color="blue"   />
        <StatCard label="Verified"            value={mockStats.verifiedHouseholds}    icon={MdVerified}      color="green"  sub={`${mockStats.unverifiedHouseholds} unverified`} />
        <StatCard label="Total Donations"     value={mockStats.totalDonations}        icon={MdCardGiftcard}  color="amber"  />
        <StatCard label="Donation Items"      value={mockStats.totalDonationItems}    icon={FaBoxOpen}       color="teal"   />
        <StatCard label="Relief Releases"     value={mockStats.totalReleases}         icon={MdLocalShipping} color="purple" />
        <StatCard label="Barangays Covered"   value={mockStats.barangaysCovered}      icon={MdBarChart}      color="red"    />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Donation trend */}
        <div className="card lg:col-span-2">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Donation Trends (Past 5 Months)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={donationTrendData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="donations" name="# Donations" fill={CHART_COLORS[0]} radius={[4,4,0,0]} />
              <Bar dataKey="items"     name="Items"        fill={CHART_COLORS[1]} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category pie */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Donations by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryDistributionData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                dataKey="value" nameKey="name" paddingAngle={3}>
                {categoryDistributionData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent registrations */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Recent Registrations</h3>
            <a href="/admin/verify" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-th">ID</th>
                  <th className="table-th">Household Head</th>
                  <th className="table-th">Barangay</th>
                  <th className="table-th">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBeneficiaries.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="table-td font-mono text-xs text-gray-500">{b.id}</td>
                    <td className="table-td font-medium">{b.head}</td>
                    <td className="table-td text-gray-500">{b.barangay}</td>
                    <td className="table-td"><Badge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent releases */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Recent Relief Releases</h3>
            <a href="/admin/releases" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-th">ID</th>
                  <th className="table-th">Household</th>
                  <th className="table-th">Drive</th>
                  <th className="table-th">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentReleases.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="table-td font-mono text-xs text-gray-500">{r.id}</td>
                    <td className="table-td font-medium">{r.householdHead}</td>
                    <td className="table-td text-xs text-gray-500">{r.drive}</td>
                    <td className="table-td text-xs text-gray-500">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
