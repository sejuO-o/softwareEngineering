import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MdVolunteerActivism, MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import toast from 'react-hot-toast';

const DEMO_CREDS = [
  { role: 'Administrator',        email: 'admin@cabuyao.gov.ph',    pw: 'admin123',   color: 'bg-blue-50 border-blue-200 text-blue-800'   },
  { role: 'Encoder / Volunteer',  email: 'encoder1@cabuyao.gov.ph', pw: 'encoder123', color: 'bg-green-50 border-green-200 text-green-800' },
  { role: 'Donor',                email: 'donor1@gmail.com',        pw: 'donor123',   color: 'bg-amber-50 border-amber-200 text-amber-800' },
  { role: 'Household Beneficiary',email: 'hh001@gmail.com',         pw: 'hh123',      color: 'bg-purple-50 border-purple-200 text-purple-800'},
];

const ROLE_REDIRECT = {
  admin:       '/admin',
  encoder:     '/encoder',
  donor:       '/donor',
  beneficiary: '/beneficiary',
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      toast.success('Welcome back!');
      // determine redirect from the user set by login
      const { user } = result; // not available here; use auth context directly
    } else {
      toast.error(result.message);
    }
  };

  // Use auth context to redirect after login
  const { user } = useAuth();
  if (user) {
    navigate(ROLE_REDIRECT[user.role] || '/login', { replace: true });
  }

  const fillDemo = (email, pw) => setForm({ email, password: pw });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* ── Background image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg-hero.webp')" }}
      />
      {/* Dark overlay so the form panel is readable */}
      <div className="absolute inset-0 bg-blue-950/50" />

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl rounded-2xl overflow-hidden">

        {/* Left panel */}
        <div className="hidden lg:flex flex-col justify-between bg-black/40 backdrop-blur-sm p-10 text-white">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <MdVolunteerActivism className="text-blue-800 text-2xl" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">CabuyaoPantryLink</h1>
                <p className="text-blue-300 text-xs">I.H.E.L.P. Cabuyao – Health</p>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-3">Relief Operations<br/>Made Digital</h2>
            <p className="text-blue-200 text-sm leading-relaxed">
              A data-driven web-based system for managing beneficiary registration,
              donation tracking, and relief distribution for Cabuyao City.
            </p>
          </div>

          {/* Demo credentials */}
          <div>
            <p className="text-xs text-blue-300 font-semibold uppercase tracking-wider mb-3">Demo Accounts</p>
            <div className="space-y-2">
              {DEMO_CREDS.map(d => (
                <button
                  key={d.role}
                  onClick={() => fillDemo(d.email, d.pw)}
                  className="w-full text-left bg-white/10 hover:bg-white/20 transition rounded-lg px-3 py-2"
                >
                  <p className="text-xs font-semibold text-white">{d.role}</p>
                  <p className="text-xs text-blue-300">{d.email}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-blue-400 mt-2">↑ Click any to auto-fill credentials</p>
          </div>
        </div>

        {/* Right panel – form */}
        <div className="bg-white p-8 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-1 lg:hidden">
            <MdVolunteerActivism className="text-blue-800 text-2xl" />
            <span className="font-bold text-blue-900 text-lg">CabuyaoPantryLink</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-1">Sign in</h2>
          <p className="text-sm text-gray-500 mb-6">Enter your credentials to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Email Address</label>
              <div className="relative">
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="email"
                  required
                  className="input-field pl-10"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
              <div className="relative">
                <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPw ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-2.5 flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
              ) : null}
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            New household?{' '}
            <Link to="/register" className="text-blue-700 hover:underline font-medium">
              Register here
            </Link>
          </p>

          {/* Mobile demo accounts */}
          <div className="mt-6 lg:hidden">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_CREDS.map(d => (
                <button
                  key={d.role}
                  onClick={() => fillDemo(d.email, d.pw)}
                  className={`text-left border rounded-lg px-2 py-1.5 text-xs ${d.color}`}
                >
                  <p className="font-semibold truncate">{d.role}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
