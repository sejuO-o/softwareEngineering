import { useState } from 'react';
import { MdEdit, MdSave, MdClose } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';
import { mockBeneficiaries, BARANGAYS } from '../../data/mockData';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';

export default function MyProfile() {
  const { user } = useAuth();
  const myHH = mockBeneficiaries.find(b => b.id === user?.householdId) || mockBeneficiaries[0];
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ phone: '0912-345-6789', address: `123 Main St., ${myHH.barangay}` });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => { setEditing(false); toast.success('Profile updated.'); };

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">My Profile</h2>
          <p className="text-sm text-gray-500 mt-0.5">Household account information</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-secondary flex items-center gap-2 text-sm">
            <MdEdit /> Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setEditing(false)} className="btn-secondary flex items-center gap-1 text-sm py-1.5 px-3">
              <MdClose className="text-sm" /> Cancel
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center gap-1 text-sm py-1.5 px-3">
              <MdSave className="text-sm" /> Save
            </button>
          </div>
        )}
      </div>

      {/* Avatar + name */}
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-purple-700 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
          {myHH.head.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-gray-800 text-lg">{myHH.head}</p>
          <p className="text-sm text-gray-500">Household Beneficiary</p>
          <div className="mt-1"><Badge status={myHH.status} /></div>
        </div>
      </div>

      {/* Account info */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-gray-700 text-sm">Account Details</h3>
        <div className="space-y-2 text-sm">
          {[
            ['Email', user?.email],
            ['Household ID', myHH.id],
            ['Registered', myHH.registered],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-1.5 border-b border-gray-50">
              <span className="text-gray-500">{k}</span>
              <span className={`font-medium ${k === 'Household ID' ? 'font-mono text-xs text-blue-700' : ''}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Household info */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-gray-700 text-sm">Household Information</h3>
        <div className="space-y-3 text-sm">
          <div>
            <label className="text-xs text-gray-400 block mb-1">Barangay</label>
            {editing ? (
              <select className="input-field" value={myHH.barangay} disabled>
                {BARANGAYS.map(b => <option key={b}>{b}</option>)}
              </select>
            ) : (
              <p className="font-medium text-gray-800">{myHH.barangay}</p>
            )}
            {editing && <p className="text-xs text-gray-400 mt-0.5">Barangay changes require admin approval.</p>}
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-1">Complete Address</label>
            {editing ? (
              <textarea className="input-field resize-none" rows={2} value={form.address}
                onChange={e => set('address', e.target.value)} />
            ) : (
              <p className="font-medium text-gray-800">{form.address}</p>
            )}
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-1">Contact Number</label>
            {editing ? (
              <input className="input-field" value={form.phone}
                onChange={e => set('phone', e.target.value)} />
            ) : (
              <p className="font-medium text-gray-800">{form.phone}</p>
            )}
          </div>

          <div className="flex justify-between py-1.5 border-b border-gray-50">
            <span className="text-gray-500">Household Members</span>
            <span className="font-medium">{myHH.members}</span>
          </div>
        </div>
      </div>

      {/* Vulnerability */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 text-sm mb-3">Vulnerability Indicators</h3>
        <div className="flex flex-wrap gap-2">
          {myHH.vulnerability.map(v => (
            <span key={v} className="text-xs bg-blue-50 text-blue-700 rounded-full px-3 py-1 font-medium">{v}</span>
          ))}
          {myHH.vulnerability.length === 0 && <p className="text-xs text-gray-400">None recorded.</p>}
        </div>
        <p className="text-xs text-gray-400 mt-3">To update vulnerability indicators, contact your barangay relief coordinator.</p>
      </div>
    </div>
  );
}
