import { useState } from 'react';
import { MdSearch, MdVisibility } from 'react-icons/md';
import { FaQrcode } from 'react-icons/fa';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { mockBeneficiaries } from '../../data/mockData';

export default function BeneficiaryList() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewModal, setViewModal] = useState(null);

  const filtered = mockBeneficiaries.filter(b => {
    const matchSearch =
      b.head.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.barangay.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-5">
      <PageHeader title="Beneficiary List" subtitle={`${mockBeneficiaries.length} registered households`} />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input className="input-field pl-9" placeholder="Search by name, ID, or barangay…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field sm:w-44" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="Verified">Verified</option>
          <option value="Unverified">Unverified</option>
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-th">HH ID</th>
                <th className="table-th">Household Head</th>
                <th className="table-th">Members</th>
                <th className="table-th">Barangay</th>
                <th className="table-th">Registered</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td font-mono text-xs text-blue-700 font-semibold">{b.id}</td>
                  <td className="table-td font-medium">{b.head}</td>
                  <td className="table-td text-center">{b.members}</td>
                  <td className="table-td text-gray-500">{b.barangay}</td>
                  <td className="table-td text-xs text-gray-500">{b.registered}</td>
                  <td className="table-td"><Badge status={b.status} /></td>
                  <td className="table-td text-right">
                    <button onClick={() => setViewModal(b)}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors">
                      <MdVisibility />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="table-td text-center text-gray-400 py-10">No households found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title={`Household — ${viewModal.id}`}>
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-gray-100 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                <FaQrcode className="text-gray-400 text-4xl" />
                <p className="text-xs text-gray-400 mt-1 font-mono">{viewModal.id}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['Head',       viewModal.head],
                ['Members',    viewModal.members],
                ['Barangay',   viewModal.barangay],
                ['Registered', viewModal.registered],
                ['Status',     viewModal.status],
              ].map(([k, v]) => (
                <div key={k} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-0.5">{k}</p>
                  <p className="font-semibold">{k === 'Status' ? <Badge status={v} /> : v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-2">Vulnerability Indicators</p>
              <div className="flex flex-wrap gap-1">
                {viewModal.vulnerability.map(v => (
                  <span key={v} className="text-xs bg-blue-50 text-blue-700 rounded-full px-2 py-0.5">{v}</span>
                ))}
              </div>
            </div>
          </div>
          <button onClick={() => setViewModal(null)} className="btn-secondary w-full mt-4">Close</button>
        </Modal>
      )}
    </div>
  );
}
