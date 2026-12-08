import { MdCardGiftcard, MdBarChart, MdHistory, MdVolunteerActivism } from 'react-icons/md';
import StatCard from '../../components/common/StatCard';
import { mockDonations, categoryDistributionData, donationTrendData, CHART_COLORS } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';

export default function DonorDashboard() {
  const { user } = useAuth();
  const myDonations = mockDonations.filter(d => d.donor === user?.name);
  const totalItems  = myDonations.reduce((s, d) => s + d.quantity, 0);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-amber-700 to-amber-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold mb-1">Thank you, {user?.name}! 🙏</h2>
            <p className="text-amber-200 text-sm">
              Your generosity supports families across Cabuyao City.
            </p>
          </div>
          <MdVolunteerActivism className="text-5xl text-amber-300 opacity-60" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="My Donations"    value={myDonations.length} icon={MdCardGiftcard}  color="amber"  />
        <StatCard label="Items Donated"   value={totalItems}         icon={MdHistory}       color="teal"   />
        <StatCard label="Total Donations" value={mockDonations.length} icon={MdBarChart}    color="blue"   sub="All donors" />
        <StatCard label="Families Helped" value={5}                  icon={MdVolunteerActivism} color="green" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">System-wide Donation Trends</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={donationTrendData} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="items" name="Items" fill={CHART_COLORS[2]} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Donations by Category</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryDistributionData} cx="50%" cy="50%"
                innerRadius={45} outerRadius={75} dataKey="value" nameKey="name" paddingAngle={3}>
                {categoryDistributionData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={v => `${v}%`} />
              <Legend iconSize={9} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link to="/donor/log-donation"
          className="card flex flex-col items-center gap-3 py-6 hover:border-amber-300 hover:bg-amber-50 transition-colors cursor-pointer text-center">
          <MdCardGiftcard className="text-3xl text-amber-600" />
          <div>
            <p className="font-semibold text-gray-800 text-sm">Log a Donation</p>
            <p className="text-xs text-gray-500 mt-0.5">Record your contribution</p>
          </div>
        </Link>
        <Link to="/donor/my-donations"
          className="card flex flex-col items-center gap-3 py-6 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer text-center">
          <MdHistory className="text-3xl text-blue-600" />
          <div>
            <p className="font-semibold text-gray-800 text-sm">My Donations</p>
            <p className="text-xs text-gray-500 mt-0.5">View your history</p>
          </div>
        </Link>
      </div>

      {/* Recent my donations */}
      {myDonations.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">My Recent Contributions</h3>
          <div className="space-y-2">
            {myDonations.slice(0, 3).map(d => (
              <div key={d.id} className="flex items-center justify-between bg-amber-50 rounded-lg px-3 py-2.5">
                <div>
                  <p className="text-sm font-medium text-gray-800">{d.category}</p>
                  <p className="text-xs text-gray-500">{d.date} · {d.id}</p>
                </div>
                <span className="font-bold text-amber-700">{d.quantity} <span className="font-normal text-xs">{d.unit}</span></span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
