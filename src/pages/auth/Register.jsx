import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MdVolunteerActivism, MdPerson, MdEmail, MdLock, MdPhone, MdHome } from 'react-icons/md';
import toast from 'react-hot-toast';
import { BARANGAYS, VULNERABILITY_INDICATORS } from '../../data/mockData';

const STEPS = ['Account', 'Household', 'Vulnerability'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '',
    barangay: '', address: '', memberCount: '', headRelationship: 'Head',
    vulnerabilities: [],
  });

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const toggleVuln = (v) => {
    setForm(f => ({
      ...f,
      vulnerabilities: f.vulnerabilities.includes(v)
        ? f.vulnerabilities.filter(x => x !== v)
        : [...f.vulnerabilities, v],
    }));
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (step === 0) {
      if (form.password !== form.confirmPassword) {
        toast.error('Passwords do not match.'); return;
      }
    }
    setStep(s => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    register({ ...form, role: 'beneficiary' });
    toast.success('Registration submitted! Awaiting verification.');
    navigate('/beneficiary');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg-hero.webp')" }}
      />
      <div className="absolute inset-0 bg-blue-950/55" />

      <div className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 bg-blue-700 rounded-xl flex items-center justify-center">
            <MdVolunteerActivism className="text-white text-xl" />
          </div>
          <div>
            <h1 className="font-bold text-blue-900 text-base leading-tight">CabuyaoPantryLink</h1>
            <p className="text-gray-400 text-xs">Household Beneficiary Registration</p>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                ${i < step ? 'bg-green-600 text-white' : i === step ? 'bg-blue-700 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium ${i === step ? 'text-blue-700' : 'text-gray-400'}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* Step 0 – Account */}
        {step === 0 && (
          <form onSubmit={nextStep} className="space-y-4">
            <h2 className="text-base font-semibold text-gray-700 mb-3">Account Information</h2>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Full Name (Household Head)</label>
              <div className="relative">
                <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required className="input-field pl-9" placeholder="Juan dela Cruz" value={form.name}
                  onChange={e => set('name', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Email Address</label>
              <div className="relative">
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="email" className="input-field pl-9" placeholder="you@email.com"
                  value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Phone Number</label>
              <div className="relative">
                <MdPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required className="input-field pl-9" placeholder="09XX-XXX-XXXX"
                  value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
              <div className="relative">
                <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="password" className="input-field pl-9" placeholder="••••••••"
                  value={form.password} onChange={e => set('password', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Confirm Password</label>
              <div className="relative">
                <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="password" className="input-field pl-9" placeholder="••••••••"
                  value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full py-2.5">Next: Household Info →</button>
          </form>
        )}

        {/* Step 1 – Household */}
        {step === 1 && (
          <form onSubmit={nextStep} className="space-y-4">
            <h2 className="text-base font-semibold text-gray-700 mb-3">Household Information</h2>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Barangay</label>
              <div className="relative">
                <MdHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <select required className="input-field pl-9" value={form.barangay} onChange={e => set('barangay', e.target.value)}>
                  <option value="">Select barangay…</option>
                  {BARANGAYS.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Complete Address</label>
              <textarea required className="input-field resize-none" rows={2} placeholder="House No., Street, Sitio…"
                value={form.address} onChange={e => set('address', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Number of Household Members</label>
              <input required type="number" min="1" max="30" className="input-field" placeholder="e.g. 5"
                value={form.memberCount} onChange={e => set('memberCount', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Your Relationship to Household</label>
              <select className="input-field" value={form.headRelationship} onChange={e => set('headRelationship', e.target.value)}>
                <option>Head</option>
                <option>Spouse</option>
                <option>Son/Daughter</option>
                <option>Other</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(0)} className="btn-secondary flex-1 py-2.5">← Back</button>
              <button type="submit" className="btn-primary flex-1 py-2.5">Next: Vulnerability →</button>
            </div>
          </form>
        )}

        {/* Step 2 – Vulnerability indicators */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-base font-semibold text-gray-700 mb-1">Vulnerability Indicators</h2>
            <p className="text-xs text-gray-500 mb-3">Select all that apply to your household. This helps prioritize relief distribution.</p>
            <div className="grid grid-cols-1 gap-2">
              {VULNERABILITY_INDICATORS.map(v => (
                <label key={v} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors
                  ${form.vulnerabilities.includes(v) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="checkbox" checked={form.vulnerabilities.includes(v)} onChange={() => toggleVuln(v)}
                    className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">{v}</span>
                </label>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mt-2">
              <strong>Note:</strong> Your registration will be <strong>Unverified</strong> until a Relief Coordinator validates your residency documents.
              You will be notified once verified.
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 py-2.5">← Back</button>
              <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5">
                {loading ? 'Submitting…' : 'Submit Registration'}
              </button>
            </div>
          </form>
        )}

        <p className="text-sm text-center text-gray-500 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
