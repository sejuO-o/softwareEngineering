import { useState } from 'react';
import { MdSearch, MdCheckCircle, MdCancel, MdVisibility, MdFilterList } from 'react-icons/md';
import { FaQrcode } from 'react-icons/fa';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { mockBeneficiaries } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function VerifyBeneficiaries() {
  const [beneficiaries, setBeneficiaries] = useState(mockBeneficiaries);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewModal, setViewModal] = useState(null);

  const filtered = beneficiaries.filter(b => {
    const matchSearch =
      b.head.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.barangay.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const verify = (id) => {
    setBeneficiaries(bs => bs.map(b => b.id === id ? { ...b, status: 'Verified' } : b));
    toast.success('Household verified successfully.');
    setViewModal(null);
  };

  const reject = (id) => {
    setBeneficiaries(bs => bs.map(b => b.id === id ? { ...b, status: 'Unverified' } : b));
    toast.error('Household marked as Unverified.');
    setViewModal(null);
  };

  const unverifiedCount = beneficiaries.filter(b => b.status === 'Unverified').length;
  const verifiedCount   = beneficiaries.filter(b => b.status === 'Verified').length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Verify Beneficiaries"
        subtitle="Review and approve household registrations"
      />

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card py-4 text-center border-l-4 border-l-blue-500">
          <p className="text-2xl font-bold text-gray-800">{beneficiaries.length}</p>
          <p className="text-xs text-gray-500 mt-1">Total Registered</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-green-500">
          <p className="text-2xl font-bold text-green-700">{verifiedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Verified</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-amber-500">
          <p className="text-2xl font-bold text-amber-600">{unverifiedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Pending Verification</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input className="input-field pl-9"
            placeholder="Search by name, ID, or barangay…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field sm:w-44" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="Verified">Verified</option>
          <option value="Unverified">Unverified</option>
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-th">HH ID</th>
                <th className="table-th">Household Head</th>
                <th className="table-th">Members</th>
                <th className="table-th">Barangay</th>
                <th className="table-th">Vulnerability</th>
                <th className="table-th">Registered</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td font-mono text-xs font-semibold text-blue-700">{b.id}</td>
                  <td className="table-td font-medium">{b.head}</td>
                  <td className="table-td text-center">{b.members}</td>
                  <td className="table-td text-gray-500">{b.barangay}</td>
                  <td className="table-td">
                    <div className="flex flex-wrap gap-1">
                      {b.vulnerability.slice(0,2).map(v => (
                        <span key={v} className="text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-0.5">{v}</span>
                      ))}
                      {b.vulnerability.length > 2 && (
                        <span className="text-xs text-gray-400">+{b.vulnerability.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td className="table-td text-xs text-gray-500">{b.registered}</td>
                  <td className="table-td"><Badge status={b.status} /></td>
                  <td className="table-td">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setViewModal(b)}
                        className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors" title="View">
                        <MdVisibility />
                      </button>
                      {b.status === 'Unverified' && (
                        <button onClick={() => verify(b.id)}
                          className="p-1.5 rounded hover:bg-green-50 text-green-600 transition-colors" title="Verify">
                          <MdCheckCircle />
                        </button>
                      )}
                      {b.status === 'Verified' && (
                        <button onClick={() => reject(b.id)}
                          className="p-1.5 rounded hover:bg-red-50 text-red-500 transition-colors" title="Revoke">
                          <MdCancel />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="table-td text-center text-gray-400 py-10">No households found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)}
          title={`Household Details — ${viewModal.id}`} maxWidth="max-w-xl">
          <div className="space-y-5">
            {/* QR placeholder */}
            <div className="flex justify-center">
              <div className="w-28 h-28 bg-gray-100 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                <FaQrcode className="text-gray-400 text-4xl" />
                <p className="text-xs text-gray-400 mt-1">{viewModal.qr}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['Household ID',   viewModal.id],
                ['Household Head', viewModal.head],
                ['Members',        viewModal.members],
                ['Barangay',       viewModal.barangay],
                ['Registered',     viewModal.registered],
                ['Status',         viewModal.status],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                  <p className="font-semibold text-gray-800">
                    {label === 'Status' ? <Badge status={value} /> : value}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2">Vulnerability Indicators</p>
              <div className="flex flex-wrap gap-2">
                {viewModal.vulnerability.map(v => (
                  <span key={v} className="text-xs bg-blue-50 text-blue-700 rounded-full px-3 py-1 font-medium">{v}</span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2 border-t border-gray-100">
              <button onClick={() => setViewModal(null)} className="btn-secondary flex-1">Close</button>
              {viewModal.status === 'Unverified' ? (
                <button onClick={() => verify(viewModal.id)} className="btn-success flex-1 flex items-center justify-center gap-2">
                  <MdCheckCircle /> Verify Household
                </button>
              ) : (
                <button onClick={() => reject(viewModal.id)} className="btn-danger flex-1 flex items-center justify-center gap-2">
                  <MdCancel /> Revoke Verification
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
