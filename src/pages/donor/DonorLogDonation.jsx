import { useState } from 'react';
import { MdCheckCircle, MdCardGiftcard, MdAdd, MdDelete } from 'react-icons/md';
import PageHeader from '../../components/common/PageHeader';
import { ITEM_CATEGORIES } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

function genId() { return `DON-${String(Date.now()).slice(-4)}`; }

export default function DonorLogDonation() {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    message: '',
    anonymous: false,
    items: [{ category: 'Rice', quantity: '', unit: 'kg' }],
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addItem    = () => setForm(f => ({ ...f, items: [...f.items, { category: 'Canned Goods', quantity: '', unit: 'pcs' }] }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i, k, v) => setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [k]: v } : item) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.items.some(i => !i.quantity)) { toast.error('Enter quantity for all items.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setSubmitted({ ...form, id: genId(), donor: form.anonymous ? 'Anonymous' : user?.name });
    setLoading(false);
    toast.success('Your donation has been logged. Thank you!');
  };

  const reset = () => {
    setForm({ date: new Date().toISOString().slice(0,10), message: '', anonymous: false, items: [{ category: 'Rice', quantity: '', unit: 'kg' }] });
    setSubmitted(null);
  };

  /* Success */
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="card text-center space-y-5">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
            <MdCheckCircle className="text-amber-600 text-4xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Donation Recorded!</h2>
            <p className="text-sm text-gray-500">Reference: <span className="font-mono font-bold text-amber-700">{submitted.id}</span></p>
          </div>
          <div className="text-left space-y-2 text-sm bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Donor</span><span className="font-medium">{submitted.donor}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Date</span><span className="font-medium">{submitted.date}</span></div>
            {submitted.message && (
              <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Message</span><span className="font-medium text-xs">{submitted.message}</span></div>
            )}
            <div className="pt-1">
              <p className="text-gray-500 text-xs mb-1">Items</p>
              {submitted.items.map((item, i) => (
                <div key={i} className="flex justify-between py-0.5">
                  <span>{item.category}</span>
                  <span className="font-semibold">{item.quantity} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-800">
            Your donation has been received by the system. A relief coordinator will confirm receipt shortly.
          </div>
          <button onClick={reset} className="btn-primary w-full">Log Another Donation</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <PageHeader title="Log My Donation" subtitle="Record the relief goods you are contributing" />

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Donor info */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MdCardGiftcard className="text-amber-600 text-xl" />
            <h3 className="font-semibold text-gray-700">Donor Information</h3>
          </div>
          <div className="bg-blue-50 rounded-lg px-4 py-3 text-sm text-blue-800 flex items-center justify-between">
            <span>Donating as: <strong>{user?.name}</strong></span>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.anonymous} onChange={e => set('anonymous', e.target.checked)}
              className="w-4 h-4 text-amber-600 rounded" />
            <span className="text-sm text-gray-700">Donate anonymously (your name will not appear in reports)</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Date *</label>
              <input required type="date" className="input-field"
                value={form.date} onChange={e => set('date', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Personal Message (optional)</label>
              <input className="input-field" placeholder="e.g. For the families of Banay-banay"
                value={form.message} onChange={e => set('message', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-700">Items to Donate</h3>
            <button type="button" onClick={addItem}
              className="flex items-center gap-1 text-sm text-amber-700 hover:text-amber-900 font-medium">
              <MdAdd /> Add Item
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
                    className="p-1.5 rounded hover:bg-red-50 text-red-400">
                    <MdDelete />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading} className="btn-warning w-full py-3 text-base">
          {loading ? 'Submitting…' : 'Submit Donation'}
        </button>
      </form>
    </div>
  );
}
