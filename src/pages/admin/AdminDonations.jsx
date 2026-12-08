import { useState } from 'react';
import { MdSearch, MdVisibility } from 'react-icons/md';
import { FaBoxOpen } from 'react-icons/fa';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/common/StatCard';
import { mockDonations, ITEM_CATEGORIES } from '../../data/mockData';
import { MdCardGiftcard } from 'react-icons/md';

export default function AdminDonations() {
  const [donations] = useState(mockDonations);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewModal, setViewModal] = useState(null);

  const filtered = donations.filter(d => {
    const matchSearch = d.donor.toLowerCase().includes(search.toLowerCase()) ||
                        d.id.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || d.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const totalItems = donations.reduce((sum, d) => sum + d.quantity, 0);
  const categories  = [...new Set(donations.map(d => d.category))];

  return (
    <div className="space-y-5">
      <PageHeader title="Donation Log" subtitle="All recorded donations to CabuyaoPantryLink" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Total Donations"  value={donations.length} icon={MdCardGiftcard} color="amber"  />
        <StatCard label="Total Items"      value={totalItems}        icon={FaBoxOpen}      color="teal"   />
        <StatCard label="Unique Donors"    value={new Set(donations.map(d => d.donor)).size} icon={MdCardGiftcard} color="blue" />
        <StatCard label="Categories"       value={categories.length} icon={FaBoxOpen}      color="green"  />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input className="input-field pl-9" placeholder="Search by donor or ID…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field sm:w-48" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
          <option value="all">All Categories</option>
          {ITEM_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-th">ID</th>
                <th className="table-th">Donor</th>
                <th className="table-th">Category</th>
                <th className="table-th">Quantity</th>
                <th className="table-th">Date</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(d => (
                <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td font-mono text-xs text-gray-500">{d.id}</td>
                  <td className="table-td font-medium">{d.donor}</td>
                  <td className="table-td">
                    <span className="bg-amber-50 text-amber-700 text-xs rounded-full px-2 py-0.5">{d.category}</span>
                  </td>
                  <td className="table-td font-semibold">{d.quantity} <span className="text-gray-400 font-normal text-xs">{d.unit}</span></td>
                  <td className="table-td text-xs text-gray-500">{d.date}</td>
                  <td className="table-td"><Badge status={d.status} /></td>
                  <td className="table-td text-right">
                    <button onClick={() => setViewModal(d)}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors">
                      <MdVisibility />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="table-td text-center text-gray-400 py-10">No donations found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title={`Donation — ${viewModal.id}`}>
          <div className="space-y-3 text-sm">
            {[
              ['Donation ID', viewModal.id],
              ['Donor',       viewModal.donor],
              ['Category',    viewModal.category],
              ['Quantity',    `${viewModal.quantity} ${viewModal.unit}`],
              ['Date',        viewModal.date],
              ['Status',      viewModal.status],
              ['Notes',       viewModal.notes || '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium text-gray-800">{k === 'Status' ? <Badge status={v} /> : v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setViewModal(null)} className="btn-secondary w-full mt-4">Close</button>
        </Modal>
      )}
    </div>
  );
}
