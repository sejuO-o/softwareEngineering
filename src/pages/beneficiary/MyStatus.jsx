import { MdCheckCircle, MdPending, MdVerified, MdArrowForward } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';
import { mockBeneficiaries } from '../../data/mockData';
import Badge from '../../components/common/Badge';

const STEPS = [
  { key: 'registered',  label: 'Registration Submitted',      desc: 'Household profile and documents submitted online.' },
  { key: 'duplicate',   label: 'Duplicate Check Passed',      desc: 'No duplicate household record found in the system.' },
  { key: 'account',     label: 'Unverified Account Created',  desc: 'Unique Household ID and QR code assigned.' },
  { key: 'review',      label: 'Under Admin Review',          desc: 'Residency documents forwarded to Relief Coordinator for validation.' },
  { key: 'verified',    label: 'Verification Approved',       desc: 'Household status set to Verified — eligible for relief.' },
];

export default function MyStatus() {
  const { user } = useAuth();
  const myHH = mockBeneficiaries.find(b => b.id === user?.householdId) || mockBeneficiaries[0];
  const isVerified = myHH.status === 'Verified';
  const currentStep = isVerified ? 5 : 3; // 3 = under review; 5 = fully verified

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-800">My Verification Status</h2>
        <p className="text-sm text-gray-500 mt-0.5">Track your household's verification progress</p>
      </div>

      {/* Current status card */}
      <div className={`rounded-2xl p-5 ${isVerified ? 'bg-green-700 text-white' : 'bg-amber-600 text-white'}`}>
        <div className="flex items-center gap-3 mb-2">
          {isVerified
            ? <MdVerified className="text-3xl" />
            : <MdPending className="text-3xl" />
          }
          <div>
            <p className="text-xs opacity-80">Current Status</p>
            <p className="font-bold text-lg">{myHH.status}</p>
          </div>
        </div>
        <p className="text-sm opacity-90">
          {isVerified
            ? 'Your household is fully verified and can claim relief at distribution drives.'
            : 'Your documents are being reviewed by the Relief Coordinator. Please wait for notification.'
          }
        </p>
      </div>

      {/* Progress timeline */}
      <div className="card space-y-0 p-0 overflow-hidden">
        {STEPS.map((step, i) => {
          const done    = i < currentStep;
          const active  = i === currentStep - 1;
          const pending = i >= currentStep;
          return (
            <div key={step.key} className={`flex items-start gap-4 px-5 py-4 ${i < STEPS.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                  ${done ? 'bg-green-600 text-white' : active ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {done ? <MdCheckCircle className="text-lg" /> : <span className="text-xs font-bold">{i + 1}</span>}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-0.5 h-6 mt-1 ${done ? 'bg-green-400' : 'bg-gray-200'}`} />
                )}
              </div>
              <div className="pt-1">
                <p className={`text-sm font-semibold ${done ? 'text-green-700' : active ? 'text-amber-700' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Household summary */}
      <div className="card space-y-2 text-sm">
        <h3 className="font-semibold text-gray-700 mb-1">Household Summary</h3>
        {[
          ['Household ID',   myHH.id],
          ['Household Head', myHH.head],
          ['Barangay',       myHH.barangay],
          ['Members',        myHH.members],
          ['Registered',     myHH.registered],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-gray-50 pb-1.5">
            <span className="text-gray-500">{k}</span>
            <span className="font-medium">{k === 'Household ID' ? <span className="font-mono text-xs text-blue-700">{v}</span> : v}</span>
          </div>
        ))}
        <div className="flex justify-between pt-1">
          <span className="text-gray-500">Status</span>
          <Badge status={myHH.status} />
        </div>
      </div>

      {!isVerified && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
          <strong>What to do next:</strong> Ensure you have submitted valid residency documents (barangay certificate,
          valid ID). If your documents were rejected, you may resubmit. Contact your barangay office for assistance.
        </div>
      )}
    </div>
  );
}
