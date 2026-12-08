import { MdLocalShipping, MdVisibility } from 'react-icons/md';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockBeneficiaries, mockReleases } from '../../data/mockData';
import Modal from '../../components/common/Modal';

export default function ClaimHistory() {
  const { user } = useAuth();
  const myHH = mockBeneficiaries.find(b => b.id === user?.householdId) || mockBeneficiaries[0];
  const myReleases = mockReleases.filter(r => r.householdId === myHH.id);
  const [viewModal, setViewModal] = useState(null);

  const totalItems = myReleases.reduce((sum, r) =>
    sum + r.items.reduce((s, i) => s + Number(i.qty), 0), 0
  );

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Claim History</h2>
        <p className="text-sm text-gray-500 mt-0.5">All relief goods received by your household</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card py-4 text-center border-l-4 border-l-green-500">
          <p className="text-2xl font-bold text-green-700">{myReleases.length}</p>
          <p className="text-xs text-gray-500 mt-1">Total Claims</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-blue-500">
          <p className="text-2xl font-bold text-blue-700">{totalItems}</p>
          <p className="text-xs text-gray-500 mt-1">Items Received</p>
        </div>
        <div className="card py-4 text-center border-l-4 border-l-purple-500">
          <p className="text-2xl font-bold text-purple-700">{new Set(myReleases.map(r => r.drive)).size}</p>
          <p className="text-xs text-gray-500 mt-1">Distribution Drives</p>
        </div>
      </div>

      {myReleases.length === 0 ? (
        <div className="card text-center py-16 text-gray-400">
          <MdLocalShipping className="text-5xl mx-auto mb-3" />
          <p className="text-sm">No relief claims yet.</p>
          <p className="text-xs mt-1">Claims will appear here after you receive goods at a distribution drive.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myReleases.map(r => (
            <div key={r.id} className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{r.drive}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{r.date} · <span className="font-mono text-blue-700">{r.id}</span></p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5 font-medium">Received</span>
                  <button onClick={() => setViewModal(r)}
                    className="p-1.5 rounded hover:bg-blue-50 text-blue-600">
                    <MdVisibility className="text-sm" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {r.items.map((item, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-700 rounded-full px-3 py-1">
                    {item.category}: <strong>{item.qty} {item.unit}</strong>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title={`Release Receipt — ${viewModal.id}`}>
          <div className="space-y-3 text-sm">
            {[
              ['Drive',    viewModal.drive],
              ['Date',     viewModal.date],
              ['Barangay', viewModal.barangay],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1 border-b border-gray-50">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
            <div className="pt-1">
              <p className="text-xs text-gray-400 mb-2">Items Released</p>
              {viewModal.items.map((item, i) => (
                <div key={i} className="flex justify-between bg-gray-50 rounded px-3 py-2 mb-1">
                  <span>{item.category}</span>
                  <span className="font-semibold">{item.qty} {item.unit}</span>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-800">
              This release has been recorded and deducted from donation totals in the system.
            </div>
          </div>
          <button onClick={() => setViewModal(null)} className="btn-secondary w-full mt-4">Close</button>
        </Modal>
      )}
    </div>
  );
}
