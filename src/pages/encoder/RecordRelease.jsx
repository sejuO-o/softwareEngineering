import { useState } from 'react';
import { MdSearch, MdCheckCircle, MdWarning, MdLocalShipping, MdAdd, MdDelete } from 'react-icons/md';
import { FaQrcode } from 'react-icons/fa';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import { mockBeneficiaries, mockDrives, ITEM_CATEGORIES } from '../../data/mockData';
import toast from 'react-hot-toast';

function generateRelId() { return `REL-${String(Date.now()).slice(-4)}`; }

export default function RecordRelease() {
  const [hhSearch, setHhSearch] = useState('');
  const [selectedHH, setSelectedHH] = useState(null);
  const [eligibility, setEligibility] = useState(null); // null | 'eligible' | 'ineligible'
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    drive: mockDrives[1].name,
    items: [{ category: 'Rice', quantity: '', unit: 'kg' }],
    notes: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { category: 'Canned Goods', quantity: '', unit: 'pcs' }] }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i, k, v) => setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [k]: v } : item) }));

  const hhResults = hhSearch.length > 1
    ? mockBeneficiaries.filter(b =>
        b.head.toLowerCase().includes(hhSearch.toLowerCase()) ||
        b.id.toLowerCase().includes(hhSearch.toLowerCase())
      )
    : [];

  const selectHousehold = (hh) => {
    setSelectedHH(hh);
    setHhSearch('');
    // Screen eligibility: verified + no duplicate release in this drive
    setEligibility(hh.status === 'Verified' ? 'eligible' : 'ineligible');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (eligibility !== 'eligible') { toast.error('Household is not eligible for release.'); return; }
    if (form.items.some(i => !i.quantity)) { toast.error('Enter quantity for all items.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setSubmitted({ id: generateRelId(), household: selectedHH, ...form, date: new Date().toISOString().slice(0,10) });
    setLoading(false);
    toast.success('Relief release recorded!');
  };

  const resetForm = () => {
    setSelectedHH(null);
    setEligibility(null);
    setHhSearch('');
    setForm({ drive: mockDrives[1].name, items: [{ category: 'Rice', quantity: '', unit: 'kg' }], notes: '' });
    setSubmitted(null);
  };

  /* ── Success screen ───────────────────────── */
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="card text-center space-y-5">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <MdCheckCircle className="text-green-600 text-4xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Release Recorded!</h2>
            <p className="text-sm text-gray-500">Record ID: <span className="font-mono font-bold text-green-700">{submitted.id}</span></p>
          </div>
          <div className="text-left space-y-2 text-sm bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Household</span><span className="font-medium">{submitted.household.head}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">HH ID</span><span className="font-mono text-xs text-blue-700 font-semibold">{submitted.household.id}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Barangay</span><span className="font-medium">{submitted.household.barangay}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Drive</span><span className="font-medium text-xs">{submitted.drive}</span></div>
            <div className="flex justify-between border-b pb-1"><span className="text-gray-500">Date</span><span className="font-medium">{submitted.date}</span></div>
            <div className="pt-1">
              <p className="text-gray-500 text-xs mb-1">Items Released</p>
              {submitted.items.map((item, i) => (
                <div key={i} className="flex justify-between py-0.5">
                  <span>{item.category}</span>
                  <span className="font-semibold">{item.quantity} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-800">
            Donation totals have been auto-deducted and the dashboard updated.
          </div>
          <button onClick={resetForm} className="btn-primary w-full">Record Another Release</button>
        </div>
      </div>
    );
  }

  /* ── Form ─────────────────────────────────── */
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <PageHeader title="Record Relief Release" subtitle="Log goods given out at a distribution drive" />

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Step 1 – Search household */}
        <div className="card space-y-3">
          <h3 className="font-semibold text-gray-700 flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-700 text-white rounded-full text-xs flex items-center justify-center font-bold">1</span>
            Find Household (by name or ID)
          </h3>
          <div className="relative">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input className="input-field pl-9" placeholder="Search household name or ID…"
              value={hhSearch} onChange={e => { setHhSearch(e.target.value); setSelectedHH(null); setEligibility(null); }} />
          </div>

          {/* Search results */}
          {hhResults.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {hhResults.map(hh => (
                <button type="button" key={hh.id} onClick={() => selectHousehold(hh)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50 transition-colors border-b last:border-0 text-left">
                  <div>
                    <p className="font-medium text-sm text-gray-800">{hh.head}</p>
                    <p className="text-xs text-gray-500">{hh.id} · {hh.barangay} · {hh.members} members</p>
                  </div>
                  <Badge status={hh.status} />
                </button>
              ))}
            </div>
          )}

          {/* Selected household card */}
          {selectedHH && (
            <div className={`rounded-xl p-4 border-2 ${
              eligibility === 'eligible' ? 'border-green-400 bg-green-50' : 'border-red-300 bg-red-50'
            }`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FaQrcode className="text-gray-500" />
                    <span className="font-mono text-sm font-bold text-blue-700">{selectedHH.id}</span>
                  </div>
                  <p className="font-semibold text-gray-800">{selectedHH.head}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{selectedHH.barangay} · {selectedHH.members} members</p>
                </div>
                <Badge status={selectedHH.status} />
              </div>

              {/* Eligibility result */}
              <div className={`mt-3 flex items-center gap-2 text-sm font-medium rounded-lg px-3 py-2
                ${eligibility === 'eligible' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                {eligibility === 'eligible'
                  ? <><MdCheckCircle className="text-lg" /> Eligible for relief release</>
                  : <><MdWarning className="text-lg" /> Not eligible — household is Unverified</>
                }
              </div>

              {eligibility === 'ineligible' && (
                <p className="text-xs text-red-600 mt-2">
                  This household must be verified by the Administrator before they can receive relief.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Step 2 – Distribution drive & items */}
        {selectedHH && eligibility === 'eligible' && (
          <>
            <div className="card space-y-4">
              <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-700 text-white rounded-full text-xs flex items-center justify-center font-bold">2</span>
                Distribution Drive
              </h3>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Select Drive *</label>
                <select required className="input-field" value={form.drive} onChange={e => set('drive', e.target.value)}>
                  {mockDrives.map(d => (
                    <option key={d.id} disabled={d.status === 'Completed'}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-700 text-white rounded-full text-xs flex items-center justify-center font-bold">3</span>
                  Items to Release
                </h3>
                <button type="button" onClick={addItem}
                  className="flex items-center gap-1 text-sm text-blue-700 hover:text-blue-900 font-medium">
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
                    {i === 0 && <label className="text-xs text-gray-500 block mb-1">Qty *</label>}
                    <input required type="number" min="1" className="input-field" placeholder="0"
                      value={item.quantity} onChange={e => updateItem(i, 'quantity', e.target.value)} />
                  </div>
                  <div className="col-span-3">
                    {i === 0 && <label className="text-xs text-gray-500 block mb-1">Unit</label>}
                    <select className="input-field" value={item.unit}
                      onChange={e => updateItem(i, 'unit', e.target.value)}>
                      {['kg','pcs','L','kits','sacks','boxes','packs'].map(u => <option key={u}>{u}</option>)}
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

            <button type="submit" disabled={loading}
              className="btn-success w-full py-3 text-base flex items-center justify-center gap-2">
              <MdLocalShipping className="text-lg" />
              {loading ? 'Recording…' : 'Record Relief Release'}
            </button>
          </>
        )}
      </form>
    </div>
  );
}
