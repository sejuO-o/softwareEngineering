import { MdDownload } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { barangayCoverageData, categoryDistributionData, donationTrendData, CHART_COLORS } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function DonorReports() {
  const handleExport = (name) => toast.success(`${name} exported.`);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        subtitle="See how your contributions are making an impact"
        action={
          <button onClick={() => handleExport('Impact Report')} className="btn-warning flex items-center gap-2">
            <MdDownload /> Export Report
          </button>
        }
      />

      {/* Impact summary */}
      <div className="bg-gradient-to-r from-amber-700 to-amber-600 rounded-2xl p-6 text-white">
        <h3 className="font-bold text-lg mb-3">System Impact Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ['8', 'Households Registered'],
            ['5', 'Families Verified'],
            ['7', 'Donations Logged'],
            ['8', 'Barangays Reached'],
          ].map(([val, label]) => (
            <div key={label} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold">{val}</p>
              <p className="text-xs text-amber-200 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Distribution of donations chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Monthly Donation Trend</h3>
            <button onClick={() => handleExport('Trend')} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              <MdDownload className="text-sm" /> CSV
            </button>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={donationTrendData} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="items" name="Items Received" fill={CHART_COLORS[2]} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Donations by Category</h3>
            <button onClick={() => handleExport('Category')} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              <MdDownload className="text-sm" /> CSV
            </button>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryDistributionData} cx="50%" cy="50%"
                innerRadius={50} outerRadius={80} dataKey="value" nameKey="name" paddingAngle={3}>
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

      {/* Barangay coverage */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Relief Coverage per Barangay</h3>
          <button onClick={() => handleExport('Coverage')} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
            <MdDownload className="text-sm" /> CSV
          </button>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={barangayCoverageData} margin={{ left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="barangay" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={55} />
            <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="verified"   name="Verified HH"   fill={CHART_COLORS[1]} radius={[4,4,0,0]} />
            <Bar dataKey="unverified" name="Unverified HH" fill={CHART_COLORS[2]} radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Acknowledgment card */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
        <h3 className="font-bold text-green-800 mb-2">Transparency Acknowledgment</h3>
        <p className="text-sm text-green-700">
          All donations logged in CabuyaoPantryLink are tracked from receipt to release.
          Every relief goods release is screened for eligibility and recorded against the household's claim history,
          ensuring donations reach verified, legitimate beneficiaries in Cabuyao City.
        </p>
      </div>
    </div>
  );
}
