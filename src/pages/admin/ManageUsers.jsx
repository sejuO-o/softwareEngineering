import { useState } from 'react';
import { MdAdd, MdEdit, MdDelete, MdSearch, MdPerson } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { mockUsers } from '../../data/mockData';
import toast from 'react-hot-toast';

const ROLE_LABELS = {
  admin:       'Administrator',
  encoder:     'Encoder / Volunteer',
  donor:       'Donor',
  beneficiary: 'Household Beneficiary',
};

const ROLE_COLORS = {
  admin:       'bg-blue-100 text-blue-800',
  encoder:     'bg-green-100 text-green-800',
  donor:       'bg-amber-100 text-amber-800',
  beneficiary: 'bg-purple-100 text-purple-800',
};

export default function ManageUsers() {
  const [users, setUsers] = useState(mockUsers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [form, setForm] = useState({ name: '', email: '', role: 'encoder', status: 'active' });

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const openAdd = () => {
    setEditUser(null);
    setForm({ name: '', email: '', role: 'encoder', status: 'active' });
    setModalOpen(true);
  };

  const openEdit = (u) => {
    setEditUser(u);
    setForm({ name: u.name, email: u.email, role: u.role, status: u.status });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email) { toast.error('Name and email are required.'); return; }
    if (editUser) {
      setUsers(us => us.map(u => u.id === editUser.id ? { ...u, ...form } : u));
      toast.success('User updated.');
    } else {
      setUsers(us => [...us, { id: Date.now(), ...form, created: new Date().toISOString().slice(0,10) }]);
      toast.success('User created.');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setUsers(us => us.filter(u => u.id !== id));
    setDeleteConfirm(null);
    toast.success('User removed.');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Manage Users & Roles"
        subtitle={`${users.length} total accounts`}
        action={
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> Add User
          </button>
        }
      />

      {/* Role summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {['admin','encoder','donor','beneficiary'].map(r => (
          <div key={r} className="card py-4 text-center cursor-pointer hover:border-blue-200 transition-colors"
            onClick={() => setRoleFilter(roleFilter === r ? 'all' : r)}>
            <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === r).length}</p>
            <p className="text-xs text-gray-500 mt-1">{ROLE_LABELS[r]}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input className="input-field pl-9" placeholder="Search by name or email…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field sm:w-48" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
          <option value="all">All Roles</option>
          <option value="admin">Administrator</option>
          <option value="encoder">Encoder / Volunteer</option>
          <option value="donor">Donor</option>
          <option value="beneficiary">Beneficiary</option>
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-th">User</th>
                <th className="table-th">Email</th>
                <th className="table-th">Role</th>
                <th className="table-th">Status</th>
                <th className="table-th">Created</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                        {u.name.charAt(0)}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="table-td text-gray-500">{u.email}</td>
                  <td className="table-td">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${ROLE_COLORS[u.role]}`}>
                      {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td className="table-td"><Badge status={u.status} /></td>
                  <td className="table-td text-gray-500 text-xs">{u.created}</td>
                  <td className="table-td">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(u)}
                        className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors" title="Edit">
                        <MdEdit />
                      </button>
                      <button onClick={() => setDeleteConfirm(u)}
                        className="p-1.5 rounded hover:bg-red-50 text-red-500 transition-colors" title="Delete">
                        <MdDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="table-td text-center text-gray-400 py-10">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}
        title={editUser ? 'Edit User' : 'Add New User'}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Full Name</label>
            <input className="input-field" placeholder="Full name" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Email</label>
            <input type="email" className="input-field" placeholder="email@example.com" value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Role</label>
            <select className="input-field" value={form.role}
              onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              <option value="admin">Administrator</option>
              <option value="encoder">Encoder / Volunteer</option>
              <option value="donor">Donor</option>
              <option value="beneficiary">Household Beneficiary</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
            <select className="input-field" value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={handleSave} className="btn-primary flex-1">
              {editUser ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Confirm Delete">
        <p className="text-sm text-gray-600 mb-4">
          Remove <strong>{deleteConfirm?.name}</strong> from the system? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={() => handleDelete(deleteConfirm.id)} className="btn-danger flex-1">Delete</button>
        </div>
      </Modal>
    </div>
  );
}
