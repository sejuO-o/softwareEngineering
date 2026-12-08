import { useState } from 'react';
import { MdCheckCircle, MdPerson, MdHome, MdGroups } from 'react-icons/md';
import { FaQrcode } from 'react-icons/fa';
import PageHeader from '../../components/common/PageHeader';
import { BARANGAYS, VULNERABILITY_INDICATORS } from '../../data/mockData';
import toast from 'react-hot-toast';

const STEPS = ['Household Info', 'Vulnerability', 'Review & Submit'];

function generateId() {
  return `HH-${String(Math.floor(Math.random() * 9000) + 1000)}`;
}

export default function RegisterHousehold() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    head: '', barangay: '', address: '', members: '',
    phone: '', relationship: 'Head',
    vulnerabilities: [],
    duplicateCheck: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleVuln = (v) => {
    setForm(f => ({
      ...f,
      vulnerabilities: f.vulnerabilities.includes(v)
        ? f.vulnerabilities.filter(x => x !== v)
        : [...f.vulnerabilities, v],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const newId = generateId();
    setSubmitted({ ...form, id: newId, qr: `QR-${newId}`, status: 'Unverified' });
    setLoading(false);
    toast.success('Household registered successfully!');
  };

  const resetForm = () => {
    setForm({ head: '', barangay: '', address: '', members: '', phone: '', relationship: 'Head', vulnerabilities: [], duplicateCheck: false });
    setStep(0);
    setSubmitted(null);
  };

  /* ── Success screen ─────────────────────────────── */
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto space-y-5">
        <div className="card text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <MdCheckCircle className="text-green-600 text-4xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Household Registered!</h2>
            <p className="text-sm text-gray-500 mt-1">Status is <strong>Unverified</strong> until residency documents are validated by the administrator.</p>
          </div>

          {/* QR Code placeholder */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dashed border-gray-300 flex flex-col items-center gap-2">
            <FaQrcode className="text-gray-400 text-6xl" />
            <p className="font-mono text-sm font-bold text-gray-700">{submitted.id}</p>
            <p className="text-xs text-gray-400">{submitted.qr}</p>
          </div>

          <div className="text-left space-y-2 text-sm">
            {[
              ['Household Head', submitted.head],
              ['Barangay',       submitted.barangay],
              ['Members',        submitted.members],
              ['Phone',          submitted.phone],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-gray-50 py-1">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={resetForm} className="btn-primary flex-1">Register Another</button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Form ───────────────────────────────────────── */
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <PageHeader title="Register Beneficiary Household" subtitle="Encode household profile and residency information" />

      {/* Step indicator */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                ${i < step  ? 'bg-green-600 border-green-600 text-white'
                : i === step ? 'bg-blue-700 border-blue-700 text-white'
                             : 'bg-white border-gray-300 text-gray-400'}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${i === step ? 'text-blue-700' : 'text-gray-400'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mb-5 mx-1 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card">
        {/* Step 0 – Household Info */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <MdPerson className="text-blue-700 text-xl" />
              <h3 className="font-semibold text-gray-700">Household Information</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-1">Household Head Full Name *</label>
                <input required className="input-field" placeholder="e.g. Juan dela Cruz"
                  value={form.head} onChange={e => set('head', e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Barangay *</label>
                <select required className="input-field" value={form.barangay} onChange={e => set('barangay', e.target.value)}>
                  <option value="">Select barangay…</option>
                  {BARANGAYS.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Number of Members *</label>
                <input required type="number" min="1" max="30" className="input-field" placeholder="e.g. 5"
                  value={form.members} onChange={e => set('members', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-1">Complete Address *</label>
                <textarea required className="input-field resize-none" rows={2}
                  placeholder="House No., Street, Sitio…"
                  value={form.address} onChange={e => set('address', e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Contact Number</label>
                <input className="input-field" placeholder="09XX-XXX-XXXX"
                  value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Encoder's Relationship to Head</label>
                <select className="input-field" value={form.relationship} onChange={e => set('relationship', e.target.value)}>
                  <option>Head</option>
                  <option>Spouse</option>
                  <option>Representative</option>
                  <option>Barangay Official</option>
                </select>
              </div>
            </div>

            {/* Duplicate check checkbox */}
            <label className="flex items-start gap-3 p-3 rounded-lg border border-blue-200 bg-blue-50 cursor-pointer">
              <input type="checkbox" checked={form.duplicateCheck}
                onChange={e => set('duplicateCheck', e.target.checked)}
                className="mt-0.5 w-4 h-4 text-blue-600 rounded" />
              <span className="text-sm text-blue-800">
                I confirm that I have checked for duplicate records before submitting this registration.
              </span>
            </label>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => {
                  if (!form.head || !form.barangay || !form.members) { toast.error('Please fill all required fields.'); return; }
                  if (!form.duplicateCheck) { toast.error('Please confirm duplicate check.'); return; }
                  setStep(1);
                }}
                className="btn-primary px-6">
                Next: Vulnerability →
              </button>
            </div>
          </div>
        )}

        {/* Step 1 – Vulnerability */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <MdGroups className="text-blue-700 text-xl" />
              <h3 className="font-semibold text-gray-700">Vulnerability Indicators</h3>
            </div>
            <p className="text-xs text-gray-500">Check all indicators that apply. These determine relief priority ranking.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VULNERABILITY_INDICATORS.map(v => (
                <label key={v} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors
                  ${form.vulnerabilities.includes(v) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="checkbox" checked={form.vulnerabilities.includes(v)}
                    onChange={() => toggleVuln(v)} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">{v}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep(0)} className="btn-secondary flex-1">← Back</button>
              <button onClick={() => setStep(2)} className="btn-primary flex-1">Review & Submit →</button>
            </div>
          </div>
        )}

        {/* Step 2 – Review */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700 mb-2">Review Before Submitting</h3>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
              {[
                ['Household Head', form.head],
                ['Barangay',       form.barangay],
                ['Address',        form.address],
                ['Members',        form.members],
                ['Phone',          form.phone || '—'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-medium text-gray-800 text-right max-w-xs">{v}</span>
                </div>
              ))}
              <div className="pt-1">
                <span className="text-gray-500 text-xs">Vulnerability Indicators</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {form.vulnerabilities.length === 0
                    ? <span className="text-gray-400 text-xs">None selected</span>
                    : form.vulnerabilities.map(v => (
                        <span key={v} className="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5">{v}</span>
                      ))
                  }
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
              After submission, this household will be <strong>Unverified</strong> until the Administrator validates residency documents.
              A unique Household ID and QR code will be generated automatically.
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">← Back</button>
              <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1">
                {loading ? 'Registering…' : 'Submit Registration'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
