import { useState } from 'react';
import { MdSearch, MdVisibility } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import { mockReleases } from '../../data/mockData';

export default function AdminReleases() {
  const [search, setSearch] = useState('');
  const [viewModal, setViewModal] = useState(null);

  const filtered = mockReleases.filter(r =>
    r.householdHead.toLowerCase().includes(search.toLowerCase()) ||
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.drive.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <PageHeader title="Relief Releases" subtitle={`${mockReleases.length} releases recorded`} />

      <div className="relative">
        <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
        <input className="input-field pl-9 max-w-sm" placeholder="Search releases…"
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-th">Release ID</th>
                <th className="table-th">HH ID</th>
                <th className="table-th">Household Head</th>
                <th className="table-th">Barangay</th>
                <th className="table-th">Drive</th>
                <th className="table-th">Date</th>
                <th className="table-th">Encoded By</th>
                <th className="table-th text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td font-mono text-xs text-gray-500">{r.id}</td>
                  <td className="table-td font-mono text-xs text-blue-700 font-semibold">{r.householdId}</td>
                  <td className="table-td font-medium">{r.householdHead}</td>
                  <td className="table-td text-gray-500">{r.barangay}</td>
                  <td className="table-td text-xs text-gray-500">{r.drive}</td>
                  <td className="table-td text-xs text-gray-500">{r.date}</td>
                  <td className="table-td text-xs text-gray-500">{r.encodedBy}</td>
                  <td className="table-td text-right">
                    <button onClick={() => setViewModal(r)}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors">
                      <MdVisibility />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="table-td text-center text-gray-400 py-10">No releases found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title={`Release Record — ${viewModal.id}`}>
          <div className="space-y-3 text-sm">
            {[
              ['Release ID',     viewModal.id],
              ['Household ID',   viewModal.householdId],
              ['Household Head', viewModal.householdHead],
              ['Barangay',       viewModal.barangay],
              ['Distribution Drive', viewModal.drive],
              ['Date',           viewModal.date],
              ['Encoded By',     viewModal.encodedBy],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium text-gray-800">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Items Released</p>
            <div className="space-y-1">
              {viewModal.items.map((item, i) => (
                <div key={i} className="flex justify-between bg-gray-50 rounded-lg px-3 py-2 text-sm">
                  <span className="text-gray-700">{item.category}</span>
                  <span className="font-semibold">{item.qty} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => setViewModal(null)} className="btn-secondary w-full mt-4">Close</button>
        </Modal>
      )}
    </div>
  );
}
