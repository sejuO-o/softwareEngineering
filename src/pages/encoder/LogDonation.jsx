import { useState } from 'react';
import { MdCheckCircle, MdCardGiftcard, MdAdd, MdDelete } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import { ITEM_CATEGORIES, mockDonations } from '../../data/mockData';
import toast from 'react-hot-toast';

function generateDonId() {
  return `DON-${String(Date.now()).slice(-4)}`;
}

export default function LogDonation() {
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recentDonations, setRecentDonations] = useState(mockDonations.slice(-4).reverse());

  const [form, setForm] = useState({
    donor: '', donorType: 'Individual', date: new Date().toISOString().slice(0, 10),
    notes: '',
    items: [{ category: 'Rice', quantity: '', unit: 'kg' }],
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addItem = () => setForm(f => ({
    ...f,
    items: [...f.items, { category: 'Canned Goods', quantity: '', unit: 'pcs' }],
  }));

  const removeItem = (i) => setForm(f => ({
    ...f,
    items: f.items.filter((_, idx) => idx !== i),
  }));

  const updateItem = (i, k, v) => setForm(f => ({
    ...f,
    items: f.items.map((item, idx) => idx === i ? { ...item, [k]: v } : item),
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.items.some(i => !i.quantity)) { toast.error('Enter quantity for all items.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const id = generateDonId();
    setSubmitted({ ...form, id, status: 'Received' });
    setRecentDonations(prev => [{ ...form, id, status: 'Received', date: form.date }, ...prev.slice(0, 3)]);
    setLoading(false);
    toast.success('Donation logged successfully!');
  };

  const resetForm = () => {
    setForm({ donor: '', donorType: 'Individual', date: new Date().toISOString().slice(0,10), notes: '', items: [{ category: 'Rice', quantity: '', unit: 'kg' }] });
    setSubmitted(null);
  };

  /* ── Success screen ─────────────────────────── */
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="card text-center space-y-5">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
            <MdCheckCircle className="text-amber-600 text-4xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Donation Logged!</h2>
            <p className="text-sm text-gray-500">Reference: <span className="font-mono font-bold text-amber-700">{submitted.id}</span></p>
          </div>
          <div className="text-left space-y-2 text-sm bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Donor</span><span className="font-medium">{submitted.donor || 'Anonymous'}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Type</span><span className="font-medium">{submitted.donorType}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Date</span><span className="font-medium">{submitted.date}</span></div>
            <div className="pt-1">
              <p className="text-gray-500 text-xs mb-1">Items Donated</p>
              {submitted.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm py-0.5">
                  <span>{item.category}</span>
                  <span className="font-semibold">{item.quantity} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={resetForm} className="btn-primary w-full">Log Another Donation</button>
        </div>
      </div>
    );
  }

  /* ── Form ───────────────────────────────────── */
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <PageHeader title="Log Donation" subtitle="Record incoming donations to the relief pantry" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MdCardGiftcard className="text-amber-600 text-xl" />
            <h3 className="font-semibold text-gray-700">Donor Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Donor Name</label>
              <input className="input-field" placeholder="Leave blank for Anonymous"
                value={form.donor} onChange={e => set('donor', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Donor Type</label>
              <select className="input-field" value={form.donorType} onChange={e => set('donorType', e.target.value)}>
                <option>Individual</option>
                <option>Organization / NGO</option>
                <option>Local Government</option>
                <option>Business</option>
                <option>Anonymous</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Date Received *</label>
              <input required type="date" className="input-field"
                value={form.date} onChange={e => set('date', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Notes</label>
              <input className="input-field" placeholder="Optional notes…"
                value={form.notes} onChange={e => set('notes', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-700">Donated Items</h3>
            <button type="button" onClick={addItem}
              className="flex items-center gap-1 text-sm text-blue-700 hover:text-blue-900 font-medium">
              <MdAdd className="text-lg" /> Add Item
            </button>
          </div>

          {form.items.map((item, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-5">
                {i === 0 && <label className="text-xs text-gray-500 block mb-1">Category</label>}
                <select className="input-field" value={item.category}
                  onChange={e => updateItem(i, 'category', e.target.value)}>
                  {ITEM_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-span-3">
                {i === 0 && <label className="text-xs text-gray-500 block mb-1">Quantity *</label>}
                <input required type="number" min="1" className="input-field" placeholder="0"
                  value={item.quantity} onChange={e => updateItem(i, 'quantity', e.target.value)} />
              </div>
              <div className="col-span-3">
                {i === 0 && <label className="text-xs text-gray-500 block mb-1">Unit</label>}
                <select className="input-field" value={item.unit}
                  onChange={e => updateItem(i, 'unit', e.target.value)}>
                  {['kg','pcs','L','kits','sacks','boxes','packs','bottles'].map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
              <div className="col-span-1 flex justify-center">
                {form.items.length > 1 && (
                  <button type="button" onClick={() => removeItem(i)}
                    className="p-1.5 rounded hover:bg-red-50 text-red-400 transition-colors">
                    <MdDelete />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
          {loading ? 'Logging donation…' : 'Log Donation'}
        </button>
      </form>

      {/* Recent donations */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Recently Logged</h3>
        <div className="space-y-2">
          {recentDonations.map((d, i) => (
            <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 text-sm">
              <div>
                <p className="font-medium text-gray-800">{d.donor || 'Anonymous'}</p>
                <p className="text-xs text-gray-500">{d.date}</p>
              </div>
              <span className="text-xs bg-amber-100 text-amber-700 rounded-full px-2 py-0.5 font-medium">{d.category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
