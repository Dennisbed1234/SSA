'use client';

import React, { useState, useEffect } from 'react';
import { handleClaimAction } from '../actions';

export default function DashboardPage() {
  const [sessionId, setSessionId] = useState('');
  const [userName, setUserName] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('sessionId');
    const storedName = localStorage.getItem('fullName');
    if (stored) {
      setSessionId(stored);
    }
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const handleSubmitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (accountNumber !== confirmAccountNumber) {
      setErrorMsg('Error: Account numbers do not match.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('sessionId', sessionId);
      fd.append('bankName', bankName);
      fd.append('accountNumber', accountNumber);
      fd.append('confirmAccountNumber', confirmAccountNumber);
      fd.append('routingNumber', routingNumber);

      const res = await handleClaimAction(fd);
      if (res.success) {
        setSuccessMsg('Benefit payout request submitted successfully! Your funds are processing.');
      } else {
        setErrorMsg(res.error || 'Failed to submit claim details.');
      }
    } catch {
      setErrorMsg('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-0 m-0 overflow-x-hidden">
      <div className="relative w-full max-w-[430px] mx-auto bg-white shadow-xl min-h-screen flex flex-col overflow-hidden box-border">
        
        {/* US Banner Top Bar */}
        <div className="bg-[#112e51] text-white text-[10px] px-3 py-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span>🇺🇸</span>
            <span>An official website of the United States government</span>
          </div>
          <span className="underline cursor-pointer">Here&apos;s how you know</span>
        </div>

        {/* Header with Login.gov & Custom Logo */}
        <div className="bg-[#f0f0f0] border-b border-gray-200 p-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="bg-[#d9381e] text-white font-bold text-[10px] px-1.5 py-0.5 rounded">U</span>
            <span className="font-bold text-xs tracking-wider text-black">LOGIN.GOV</span>
          </div>
          <div>
            <img src="/images/sslogo.png" alt="SSA Logo" className="w-10 h-auto object-contain" />
          </div>
        </div>

        {/* Verified Account Badge bar */}
        <div className="bg-white px-4 pt-3 pb-1 flex justify-end">
          <span className="bg-[#1d4ed8] text-white text-[11px] font-semibold px-3 py-1 rounded shadow-sm">
            Verified Account
          </span>
        </div>

        {/* Error / Success Banners */}
        {errorMsg && (
          <div className="mx-4 mt-2 bg-red-100 text-red-700 p-2 rounded text-xs text-center shadow font-medium">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mx-4 mt-2 bg-green-100 text-green-700 p-2 rounded text-xs text-center shadow font-medium">
            {successMsg}
          </div>
        )}

        {/* Main Content Area */}
        <div className="p-4 space-y-4 flex-1">
          
          {/* Welcome Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm space-y-1">
            <h2 className="text-sm font-bold text-gray-800">
              Welcome{userName ? `, ${userName}` : ''}! 👋
            </h2>
            <p className="text-[11px] text-gray-600">Your account has been successfully verified and secured.</p>
          </div>

          {/* Available Benefit Payout Box */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-3">
            <div className="text-center border-b border-gray-100 pb-3">
              <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">AVAILABLE BENEFIT PAYOUT</span>
              <h1 className="text-2xl font-black text-[#004879] mt-0.5">$6,109.47</h1>
              <p className="text-[11px] text-gray-600 mt-1 px-2">
                You have pending financial benefits ready for disbursement. Enter your bank routing and account details below to claim your funds securely.
              </p>
            </div>

            <form onSubmit={handleSubmitClaim} className="space-y-3 pt-1">
              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">Bank Name</label>
                <input
                  type="text"
                  placeholder="e.g., Chase, Bank of America"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">Account Number</label>
                <input
                  type="text"
                  placeholder="Enter account number"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm Account Number</label>
                <input
                  type="text"
                  placeholder="Re-enter account number"
                  value={confirmAccountNumber}
                  onChange={(e) => setConfirmAccountNumber(e.target.value)}
                  className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${confirmAccountNumber && accountNumber !== confirmAccountNumber ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`}
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">Routing Number</label>
                <input
                  type="text"
                  maxLength={9}
                  placeholder="9-digit routing number"
                  value={routingNumber}
                  onChange={(e) => setRoutingNumber(e.target.value)}
                  className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#112e51] hover:bg-[#0b1f36] text-white p-3 rounded font-medium text-xs transition-all shadow-md mt-2 cursor-pointer"
              >
                {loading ? 'Processing Claim...' : 'Claim Benefits'}
              </button>
            </form>
          </div>

        </div>

        {/* Footer */}
        <div className="py-3 text-center text-[10px] text-gray-400 border-t border-gray-100">
          Secure Portal - Encrypted Session
        </div>

      </div>
    </div>
  );
}
