import { FaQrcode } from 'react-icons/fa';
import { MdDownload, MdShare, MdPrint } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';
import { mockBeneficiaries } from '../../data/mockData';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';

export default function MyQR() {
  const { user } = useAuth();
  const myHH = mockBeneficiaries.find(b => b.id === user?.householdId) || mockBeneficiaries[0];

  return (
    <div className="max-w-sm mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-800">My QR / ID Code</h2>
        <p className="text-sm text-gray-500 mt-0.5">Present this at distribution drives to claim relief</p>
      </div>

      {/* QR Card */}
      <div className="card border-2 border-blue-200">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 bg-blue-700 text-white rounded-full px-4 py-1.5 text-xs font-bold mb-3">
            <span>🇵🇭</span> CabuyaoPantryLink
          </div>
          <p className="text-xs text-gray-500">I.H.E.L.P. Cabuyao – Health</p>
        </div>

        {/* QR placeholder */}
        <div className="flex justify-center mb-5">
          <div className="w-48 h-48 bg-gray-900 rounded-2xl flex flex-col items-center justify-center border-4 border-gray-800">
            {/* Simulated QR grid */}
            <div className="grid grid-cols-7 gap-0.5 p-3">
              {Array.from({ length: 49 }, (_, i) => (
                <div key={i} className={`w-4 h-4 rounded-sm ${
                  [0,1,2,3,4,5,7,12,14,19,21,26,28,33,35,40,42,43,44,45,46,47,
                   8,15,16,24,31,38,10,17,22,29,36].includes(i)
                    ? 'bg-white' : 'bg-gray-900'
                }`} />
              ))}
            </div>
            <FaQrcode className="text-white text-2xl mt-1" />
          </div>
        </div>

        {/* ID info */}
        <div className="text-center space-y-1 mb-5">
          <p className="font-mono text-2xl font-bold text-blue-800 tracking-widest">{myHH.id}</p>
          <p className="text-sm font-semibold text-gray-800">{myHH.head}</p>
          <p className="text-xs text-gray-500">{myHH.barangay} · {myHH.members} members</p>
          <div className="flex justify-center mt-2">
            <Badge status={myHH.status} />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 text-center">
          <p className="text-xs text-gray-400">Registered: {myHH.registered}</p>
          <p className="font-mono text-xs text-gray-300 mt-0.5">{myHH.qr}</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => toast.success('QR saved to downloads.')}
          className="btn-primary flex flex-col items-center gap-1 py-3 text-xs">
          <MdDownload className="text-lg" /> Save
        </button>
        <button onClick={() => toast.success('Print dialog opened.')}
          className="btn-secondary flex flex-col items-center gap-1 py-3 text-xs">
          <MdPrint className="text-lg" /> Print
        </button>
        <button onClick={() => toast.success('Share link copied.')}
          className="btn-secondary flex flex-col items-center gap-1 py-3 text-xs">
          <MdShare className="text-lg" /> Share
        </button>
      </div>

      {/* Instructions */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800 space-y-1.5">
        <p className="font-bold">How to use your QR:</p>
        <p>1. Show this QR code or Household ID to the volunteer at the distribution drive.</p>
        <p>2. The encoder will scan or enter your ID to verify your eligibility.</p>
        <p>3. Your household must be <strong>Verified</strong> to claim goods.</p>
        <p>4. Each household can claim once per distribution drive.</p>
      </div>
    </div>
  );
}
