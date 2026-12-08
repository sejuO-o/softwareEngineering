import { useState } from 'react';
import { MdSearch, MdVisibility } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { mockDonations } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export default function MyDonations() {
  const { user } = useAuth();
  const myDonations = mockDonations.filter(d => d.donor === user?.name);
  const [search, setSearch]     = useState('');
  const [viewModal, setViewModal] = useState(null);

  const totalItems = myDonations.reduce((s, d) => s + d.quantity, 0);

  const filtered = myDonations.filter(d =>
    d.category.toLowerCase().includes(search.toLowerCase()) ||
    d.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <PageHeader title="My Donations" subtitle={`${myDonations.length} donations · ${totalItems} total items`} />

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card py-4 text-center border-l-4 border-l-amber-500">
          <p className="text-2xl font-bold text-amber-700">{myDonations.length}</p>
          <p className="text-xs text-gray-500 mt-1">Donations</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-teal-500">
          <p className="text-2xl font-bold text-teal-700">{totalItems}</p>
          <p className="text-xs text-gray-500 mt-1">Items Donated</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-green-500">
          <p className="text-2xl font-bold text-green-700">{new Set(myDonations.map(d => d.category)).size}</p>
          <p className="text-xs text-gray-500 mt-1">Categories</p>
        </div>
      </div>

      {myDonations.length === 0 ? (
        <div className="card text-center py-16 text-gray-400">
          <p className="text-sm">You haven't logged any donations yet.</p>
        </div>
      ) : (
        <>
          <div className="relative max-w-sm">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input className="input-field pl-9" placeholder="Search by category or ID…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="card p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="table-th">ID</th>
                    <th className="table-th">Category</th>
                    <th className="table-th">Quantity</th>
                    <th className="table-th">Date</th>
                    <th className="table-th">Status</th>
                    <th className="table-th text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(d => (
                    <tr key={d.id} className="hover:bg-gray-50">
                      <td className="table-td font-mono text-xs text-gray-500">{d.id}</td>
                      <td className="table-td">
                        <span className="bg-amber-50 text-amber-700 text-xs rounded-full px-2 py-0.5">{d.category}</span>
                      </td>
                      <td className="table-td font-semibold">{d.quantity} <span className="text-gray-400 font-normal text-xs">{d.unit}</span></td>
                      <td className="table-td text-xs text-gray-500">{d.date}</td>
                      <td className="table-td"><Badge status={d.status} /></td>
                      <td className="table-td text-right">
                        <button onClick={() => setViewModal(d)}
                          className="p-1.5 rounded hover:bg-blue-50 text-blue-600">
                          <MdVisibility />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={6} className="table-td text-center text-gray-400 py-10">No matching donations.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title={`Donation — ${viewModal.id}`}>
          <div className="space-y-3 text-sm">
            {[
              ['Donation ID', viewModal.id],
              ['Category',   viewModal.category],
              ['Quantity',   `${viewModal.quantity} ${viewModal.unit}`],
              ['Date',       viewModal.date],
              ['Status',     viewModal.status],
              ['Notes',      viewModal.notes || '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium">{k === 'Status' ? <Badge status={v} /> : v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setViewModal(null)} className="btn-secondary w-full mt-4">Close</button>
        </Modal>
      )}
    </div>
  );
}
