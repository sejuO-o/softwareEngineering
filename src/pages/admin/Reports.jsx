import { useState } from 'react';
import { MdDownload, MdBarChart, MdPieChart, MdTableChart } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line,
} from 'recharts';
import {
  barangayCoverageData, categoryDistributionData, donationTrendData,
  mockBeneficiaries, CHART_COLORS,
} from '../../data/mockData';
import toast from 'react-hot-toast';

const priorityList = [...mockBeneficiaries]
  .filter(b => b.status === 'Verified')
  .map(b => ({
    ...b,
    score: b.members * 2 + b.vulnerability.length * 3,
  }))
  .sort((a, b) => b.score - a.score);

export default function Reports() {
  const [activeTab, setActiveTab] = useState('coverage');

  const handleExport = (name) => toast.success(`${name} report exported as CSV.`);

  const tabs = [
    { id: 'coverage',   label: 'Barangay Coverage', icon: MdBarChart },
    { id: 'donations',  label: 'Donation Trends',   icon: MdBarChart },
    { id: 'categories', label: 'Item Distribution', icon: MdPieChart },
    { id: 'priority',   label: 'Priority List',     icon: MdTableChart },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Evidence-based data for relief planning"
        action={
          <button onClick={() => handleExport('Full')} className="btn-primary flex items-center gap-2">
            <MdDownload /> Export All
          </button>
        }
      />

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map(t => (
          <button key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === t.id ? 'bg-white shadow text-blue-700' : 'text-gray-600 hover:text-gray-800'}`}>
            <t.icon className="text-base" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Barangay Coverage */}
      {activeTab === 'coverage' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={() => handleExport('Barangay Coverage')} className="btn-secondary flex items-center gap-2 text-sm">
              <MdDownload /> Export CSV
            </button>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Households per Barangay (Verified vs Unverified)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barangayCoverageData} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="barangay" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={55} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="verified"   name="Verified"   fill={CHART_COLORS[1]} radius={[4,4,0,0]} />
                <Bar dataKey="unverified" name="Unverified" fill={CHART_COLORS[3]} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Table */}
          <div className="card p-0 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="table-th">Barangay</th>
                  <th className="table-th text-center">Verified</th>
                  <th className="table-th text-center">Unverified</th>
                  <th className="table-th text-center">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {barangayCoverageData.map(b => (
                  <tr key={b.barangay} className="hover:bg-gray-50">
                    <td className="table-td font-medium">{b.barangay}</td>
                    <td className="table-td text-center text-green-700 font-semibold">{b.verified}</td>
                    <td className="table-td text-center text-amber-600 font-semibold">{b.unverified}</td>
                    <td className="table-td text-center font-bold">{b.verified + b.unverified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Donation Trends */}
      {activeTab === 'donations' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={() => handleExport('Donation Trends')} className="btn-secondary flex items-center gap-2 text-sm">
              <MdDownload /> Export CSV
            </button>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Donation & Item Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationTrendData} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="donations" name="# Donations" stroke={CHART_COLORS[0]} strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="items"     name="Items Received" stroke={CHART_COLORS[1]} strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Category Distribution */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Donation Items by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryDistributionData} cx="50%" cy="50%"
                  outerRadius={110} dataKey="value" nameKey="name" label={({ name, value }) => `${name}: ${value}%`}
                  labelLine={false}>
                  {categoryDistributionData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={v => `${v}%`} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="table-th">Category</th>
                  <th className="table-th text-right">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categoryDistributionData.map((c, i) => (
                  <tr key={c.name} className="hover:bg-gray-50">
                    <td className="table-td">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[i] }} />
                        {c.name}
                      </div>
                    </td>
                    <td className="table-td text-right font-semibold">{c.value}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Priority-ranked beneficiary list */}
      {activeTab === 'priority' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <strong>Priority Algorithm:</strong> Households are ranked by a greedy score =
            (member count × 2) + (vulnerability indicators × 3). Higher score = served first.
          </div>
          <div className="flex justify-end">
            <button onClick={() => handleExport('Priority List')} className="btn-secondary flex items-center gap-2 text-sm">
              <MdDownload /> Export CSV
            </button>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="table-th">Rank</th>
                  <th className="table-th">HH ID</th>
                  <th className="table-th">Household Head</th>
                  <th className="table-th">Barangay</th>
                  <th className="table-th text-center">Members</th>
                  <th className="table-th text-center">Vulnerabilities</th>
                  <th className="table-th text-right">Priority Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {priorityList.map((b, i) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="table-td">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                        ${i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-gray-300 text-gray-700' : i === 2 ? 'bg-amber-200 text-amber-800' : 'bg-gray-100 text-gray-500'}`}>
                        {i + 1}
                      </span>
                    </td>
                    <td className="table-td font-mono text-xs text-blue-700 font-semibold">{b.id}</td>
                    <td className="table-td font-medium">{b.head}</td>
                    <td className="table-td text-gray-500">{b.barangay}</td>
                    <td className="table-td text-center">{b.members}</td>
                    <td className="table-td text-center">{b.vulnerability.length}</td>
                    <td className="table-td text-right">
                      <span className="bg-blue-100 text-blue-800 font-bold text-xs rounded-full px-3 py-1">{b.score}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
