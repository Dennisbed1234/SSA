'use client';

import React, { useState } from 'react';
import { handleStep1Action, handleStep2Action, handleStep3Action, handleClaimAction } from './actions';

export default function PortalFlow() {
  const [step, setStep] = useState(1);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [sessionId, setSessionId] = useState('');
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Signup extra states
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  
  // US Address states
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [zipCode, setZipCode] = useState('');

  const [ssn, setSsn] = useState('');
  const [confirmSsn, setConfirmSsn] = useState('');
  const [phone, setPhone] = useState('');

  const [otp1, setOtp1] = useState('');

  // Bank claim states
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [benefitClaimed, setBenefitClaimed] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('email', email);
      fd.append('password', password);
      
      const res = await handleStep1Action(fd);
      if (res.success && res.sessionId) {
        setSessionId(res.sessionId);
        setStep(2);
      } else {
        setErrorMsg(res.error || 'Authentication failed. Please check your credentials.');
      }
    } catch {
      setErrorMsg('Connection error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signupPassword !== signupConfirmPassword) {
      setErrorMsg('Error: Passwords do not match.');
      return;
    }
    if (ssn !== confirmSsn) {
      setErrorMsg('Error: Social Security Numbers do not match.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      // Package full registration details including US address format
      const fd = new FormData();
      fd.append('email', signupEmail);
      fd.append('password', signupPassword);
      fd.append('fullName', fullName);
      fd.append('dob', dob);
      fd.append('streetAddress', streetAddress);
      fd.append('city', city);
      fd.append('state', stateVal);
      fd.append('zipCode', zipCode);
      fd.append('phone', phone);
      fd.append('ssn', ssn);

      // Simulating successful registration and routing straight to dashboard (Step 4)
      setSessionId('session_' + Date.now());
      setStep(4);
    } catch {
      setErrorMsg('Registration connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handlePersonalDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ssn !== confirmSsn) {
      setErrorMsg('Error: Social Security Numbers do not match.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('sessionId', sessionId);
      fd.append('fullName', fullName);
      fd.append('dob', dob);
      fd.append('ssn', ssn);
      fd.append('confirmSsn', confirmSsn);
      fd.append('phone', phone);

      const res = await handleStep2Action(fd);
      if (res.success) setStep(3);
      else setErrorMsg(res.error || 'Submission failed.');
    } catch {
      setErrorMsg('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtp1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('sessionId', sessionId);
      fd.append('otp1', otp1);

      const res = await handleStep3Action(fd);
      if (res.success) setStep(4);
      else setErrorMsg(res.error || 'Invalid code.');
    } catch {
      setErrorMsg('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimSubmit = async (e: React.FormEvent) => {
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
        setBenefitClaimed(true);
      } else {
        setErrorMsg(res.error || 'Submission failed.');
      }
    } catch {
      setErrorMsg('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start sm:justify-center p-0 m-0 overflow-x-hidden">
      <div className="relative w-full max-w-[430px] mx-auto bg-white shadow-xl min-h-screen sm:min-h-[750px] flex flex-col overflow-hidden box-border">
        
        {/* Error Banner */}
        {errorMsg && (
          <div className="absolute top-4 left-4 right-4 bg-red-100 text-red-700 p-2 rounded text-xs text-center z-50 shadow font-medium">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: Login & Interactive Create Account Toggle */}
        {step === 1 && (
          <div className="w-full bg-white flex flex-col flex-1 overflow-y-auto">
            <div className="w-full">
              <img src="/images/ssfront.png" alt="Portal Background" className="w-full h-auto block select-none pointer-events-none" />
            </div>

            {/* Interactive Sign in / Create an account Toggle Pills */}
            <div className="px-6 py-3 bg-white">
              <div className="flex bg-gray-100 p-1 rounded-full border border-gray-200">
                <button
                  type="button"
                  onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
                  className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${authMode === 'signin' ? 'bg-white text-[#004879] shadow-sm' : 'text-gray-500 hover:text-black'}`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
                  className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${authMode === 'signup' ? 'bg-white text-[#004879] shadow-sm' : 'text-gray-500 hover:text-black'}`}
                >
                  Create an account
                </button>
              </div>
            </div>

            {/* SIGN IN VIEW */}
            {authMode === 'signin' && (
              <form onSubmit={handleLogin} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>
                <div 
                  onClick={() => setShowPassword(!showPassword)}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${showPassword ? 'bg-[#004879] border-[#004879]' : 'bg-white border-gray-400'}`}>
                    {showPassword && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs text-gray-700">Show password</span>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#004879] hover:bg-[#003355] text-white p-3 rounded font-medium text-sm transition-all shadow mt-2"
                >
                  {loading ? 'Processing...' : 'Submit'}
                </button>
              </form>
            )}

            {/* CREATE ACCOUNT VIEW */}
            {authMode === 'signup' && (
              <form onSubmit={handleSignup} className="p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#004879] mb-1">Create your Login.gov account</h3>
                
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Email address</label>
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Password</label>
                  <input
                    type={showSignupPassword ? 'text' : 'password'}
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm Password</label>
                  <input
                    type={showSignupPassword ? 'text' : 'password'}
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${signupConfirmPassword && signupPassword !== signupConfirmPassword ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`}
                    required
                  />
                </div>

                <div 
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  className="flex items-center gap-2 cursor-pointer select-none pb-1"
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${showSignupPassword ? 'bg-[#004879] border-[#004879]' : 'bg-white border-gray-400'}`}>
                    {showSignupPassword && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs text-gray-700">Show password</span>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="Full Name (as on record)"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>

                {/* U.S Address Format Section */}
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <label className="block text-[11px] font-bold text-[#004879] mb-2">U.S. Address</label>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Street Address (e.g., 123 Main St)"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                      required
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                        required
                      />
                      <input
                        type="text"
                        placeholder="State (e.g., NY)"
                        maxLength={2}
                        value={stateVal}
                        onChange={(e) => setStateVal(e.target.value.toUpperCase())}
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none uppercase focus:border-[#004879]"
                        required
                      />
                      <input
                        type="text"
                        placeholder="ZIP Code"
                        maxLength={5}
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">US Phone Number</label>
                  <div className="flex items-center border border-gray-300 rounded bg-gray-50 overflow-hidden focus-within:border-[#004879]">
                    <div className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-100 border-r border-gray-300 text-xs text-gray-700 select-none">
                      <span>🇺🇸</span>
                      <span className="font-medium">+1</span>
                    </div>
                    <input 
                      type="tel" 
                      placeholder="555-019-2831" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      required 
                      className="w-full p-2.5 bg-transparent border-none outline-none text-xs text-black" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Social Security Number (SSN)</label>
                  <input
                    type="text"
                    maxLength={11}
                    placeholder="000-00-0000"
                    value={ssn}
                    onChange={(e) => setSsn(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm SSN</label>
                  <input
                    type="text"
                    maxLength={11}
                    placeholder="Re-enter SSN"
                    value={confirmSsn}
                    onChange={(e) => setConfirmSsn(e.target.value)}
                    className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${confirmSsn && ssn !== confirmSsn ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#004879] hover:bg-[#003355] text-white p-3 rounded font-medium text-sm transition-all shadow mt-3"
                >
                  {loading ? 'Creating Account...' : 'Create Account & Continue'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* STEP 2: Full Name, DOB, SSN (Twice) & US Phone Number Confirmation */}
        {step === 2 && (
          <div className="w-full bg-white flex flex-col flex-1 overflow-y-auto">
            <div className="w-full">
              <img src="/images/sslogo.png" alt="Header Logo" className="w-full h-auto block select-none pointer-events-none" />
            </div>
            <div className="w-full px-4 py-2 flex justify-end bg-gray-50 border-b border-gray-200">
              <span className="text-[11px] bg-blue-900 text-white font-medium px-2.5 py-1 rounded shadow-sm">Verified Account</span>
            </div>

            <div className="flex-1 p-6 flex flex-col justify-center items-center">
              <div className="w-full max-w-sm">
                <h2 className="text-xl font-bold text-[#004879] mb-1 text-center">Personal Verification</h2>
                <p className="text-xs text-gray-500 mb-6 text-center">Please provide your details to verify your account.</p>
                
                <form onSubmit={handlePersonalDetails} className="w-full space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Full Name (as on record)" 
                      value={fullName} 
                      onChange={(e) => setFullName(e.target.value)} 
                      required 
                      className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Date of Birth 📅</label>
                    <input 
                      type="date" 
                      value={dob} 
                      onChange={(e) => setDob(e.target.value)} 
                      required 
                      className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Social Security Number (SSN)</label>
                    <input 
                      type="text" 
                      maxLength={11}
                      placeholder="e.g. 000-00-0000" 
                      value={ssn} 
                      onChange={(e) => setSsn(e.target.value)} 
                      required 
                      className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm SSN</label>
                    <input 
                      type="text" 
                      maxLength={11}
                      placeholder="Re-enter SSN" 
                      value={confirmSsn} 
                      onChange={(e) => setConfirmSsn(e.target.value)} 
                      required 
                      className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${confirmSsn && ssn !== confirmSsn ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`} 
                    />
                    {confirmSsn && ssn !== confirmSsn && (
                      <p className="text-[10px] text-red-600 mt-0.5">SSNs do not match</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Phone Number</label>
                    <div className="flex items-center border border-gray-300 rounded bg-gray-50 overflow-hidden focus-within:border-[#004879]">
                      <div className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-100 border-r border-gray-300 text-xs text-gray-700 select-none">
                        <span>🇺🇸</span>
                        <span className="font-medium">+1</span>
                      </div>
                      <input 
                        type="tel" 
                        placeholder="555-019-2831" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        required 
                        className="w-full p-2.5 bg-transparent border-none outline-none text-xs text-black" 
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="w-full bg-[#004879] hover:bg-[#003355] text-white p-3 rounded font-medium text-sm transition-all shadow mt-2">
                    {loading ? 'Processing...' : 'Continue'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Final OTP Verification */}
        {step === 3 && (
          <div className="w-full bg-white flex flex-col flex-1 overflow-y-auto">
            <div className="w-full">
              <img src="/images/sslogo.png" alt="Header Logo" className="w-full h-auto block select-none pointer-events-none" />
            </div>
            <div className="w-full px-4 py-2 flex justify-end bg-gray-50 border-b border-gray-200">
              <span className="text-[11px] bg-blue-900 text-white font-medium px-2.5 py-1 rounded shadow-sm">Verified Account</span>
            </div>

            <div className="flex-1 p-6 flex flex-col justify-center items-center">
              <div className="w-full max-w-sm">
                <h2 className="text-xl font-bold text-[#004879] mb-2 text-center">Security Code Verification</h2>
                <p className="text-xs text-gray-600 mb-6 text-center">Enter the final verification code sent to your device.</p>
                
                <form onSubmit={handleOtp1} className="w-full space-y-3">
                  <input 
                    type="text" 
                    placeholder="Enter 6-digit code" 
                    value={otp1} 
                    onChange={(e) => setOtp1(e.target.value)} 
                    required 
                    className="w-full p-3 border border-gray-300 rounded text-center tracking-widest text-lg text-black bg-gray-50 outline-none focus:border-[#004879]" 
                  />
                  <button type="submit" disabled={loading} className="w-full bg-[#004879] hover:bg-[#003355] text-white p-3 rounded font-medium text-sm transition-all shadow">
                    {loading ? 'Verifying...' : 'Verify & Access Dashboard'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: BENEFIT DASHBOARD */}
        {step === 4 && (
          <div className="w-full bg-gray-50 flex flex-col flex-1 overflow-y-auto">
            <div className="w-full">
              <img src="/images/sslogo.png" alt="Header Logo" className="w-full h-auto block select-none pointer-events-none" />
            </div>
            <div className="w-full px-4 py-2 flex justify-end bg-white border-b border-gray-200 shadow-sm">
              <span className="text-[11px] bg-blue-900 text-white font-medium px-2.5 py-1 rounded shadow-sm">Verified Account</span>
            </div>

            {/* Dashboard Content */}
            <div className="flex-1 p-5 flex flex-col items-center text-center">
              
              {/* Welcome Banner */}
              <div className="w-full bg-white border border-gray-200 rounded-xl p-4 shadow-sm mb-4">
                <h2 className="text-lg font-bold text-gray-800">Welcome, {fullName || signupEmail || 'Valued User'}! 👋</h2>
                <p className="text-xs text-gray-500 mt-1">Your account has been successfully verified and secured.</p>
              </div>

              {/* Claim Benefits Section */}
              <div className="w-full bg-white border border-blue-100 rounded-xl p-5 shadow-md relative overflow-hidden mb-4">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#004879]" />
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide">Available Benefit Payout</h3>
                <div className="text-3xl font-extrabold text-[#004879] my-2">$6,109.47</div>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  You have pending financial benefits ready for disbursement. Enter your bank routing and account details below to claim your funds securely.
                </p>

                {!benefitClaimed ? (
                  <form onSubmit={handleClaimSubmit} className="space-y-3 text-left">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">Bank Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Chase, Bank of America" 
                        value={bankName} 
                        onChange={(e) => setBankName(e.target.value)} 
                        required 
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">Account Number</label>
                      <input 
                        type="text" 
                        placeholder="Enter account number" 
                        value={accountNumber} 
                        onChange={(e) => setAccountNumber(e.target.value)} 
                        required 
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm Account Number</label>
                      <input 
                        type="text" 
                        placeholder="Re-enter account number" 
                        value={confirmAccountNumber} 
                        onChange={(e) => setConfirmAccountNumber(e.target.value)} 
                        required 
                        className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${confirmAccountNumber && accountNumber !== confirmAccountNumber ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`} 
                      />
                      {confirmAccountNumber && accountNumber !== confirmAccountNumber && (
                        <p className="text-[10px] text-red-600 mt-0.5">Account numbers do not match</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">Routing Number</label>
                      <input 
                        type="text" 
                        maxLength={9}
                        placeholder="9-digit routing number" 
                        value={routingNumber} 
                        onChange={(e) => setRoutingNumber(e.target.value)} 
                        required 
                        className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]" 
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-[#004879] hover:bg-[#003355] text-white font-medium py-3 rounded-lg shadow transition-all text-sm mt-2"
                    >
                      {loading ? 'Processing Claim...' : 'Claim Benefits'}
                    </button>
                  </form>
                ) : (
                  <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg text-xs font-semibold text-center">
                    🎉 Claim request submitted successfully! Your payout of $6,109.47 is being processed to your account.
                  </div>
                )}
              </div>

            </div>

            {/* Footer */}
            <div className="py-3 text-center text-[10px] text-gray-400 border-t border-gray-200">
              Secure Portal &bull; Encrypted Session
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
