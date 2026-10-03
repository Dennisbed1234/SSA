'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { handleSignUpAction } from '../actions';

export default function SignupPage() {
  const [sessionId] = useState('session_' + Date.now());
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  
  // U.S Address states
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [zipCode, setZipCode] = useState('');

  const [ssn, setSsn] = useState('');
  const [confirmSsn, setConfirmSsn] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignupSubmit = async (e: React.FormEvent) => {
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
      const fd = new FormData();
      fd.append('sessionId', sessionId);
      fd.append('email', signupEmail);
      fd.append('password', signupPassword);
      fd.append('confirmPassword', signupConfirmPassword);
      fd.append('fullName', fullName);
      fd.append('dob', dob);
      fd.append('streetAddress', streetAddress);
      fd.append('city', city);
      fd.append('stateVal', stateVal);
      fd.append('zipCode', zipCode);
      fd.append('ssn', ssn);
      fd.append('confirmSsn', confirmSsn);
      fd.append('phone', phone);

      const res = await handleSignUpAction(fd);
      if (res.success) {
        localStorage.setItem('sessionId', res.sessionId || sessionId);
        localStorage.setItem('fullName', fullName); // <-- Crucial: saves name for the dashboard
        // Redirect immediately to dashboard upon successful sign up
        window.location.href = '/dashboard';
      } else {
        setErrorMsg(res.error || 'Registration failed.');
      }
    } catch {
      setErrorMsg('Connection error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start sm:justify-center p-0 m-0 overflow-x-hidden">
      <div className="relative w-full max-w-[430px] mx-auto bg-white shadow-xl min-h-screen flex flex-col overflow-hidden box-border">
        
        {/* Header Logo */}
        <div className="w-full">
          <img src="/images/sslogo.png" alt="Header Logo" className="w-full h-auto block select-none pointer-events-none" />
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="absolute top-4 left-4 right-4 bg-red-100 text-red-700 p-2 rounded text-xs text-center z-50 shadow font-medium">
            {errorMsg}
          </div>
        )}

        {/* Sign Up Form */}
        <form onSubmit={handleSignupSubmit} className="p-6 space-y-3 flex-1 overflow-y-auto">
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
              type={showPassword ? 'text' : 'password'}
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded text-xs text-black bg-gray-50 outline-none focus:border-[#004879]"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1">Confirm Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={signupConfirmPassword}
              onChange={(e) => setSignupConfirmPassword(e.target.value)}
              className={`w-full p-2.5 border rounded text-xs text-black bg-gray-50 outline-none ${signupConfirmPassword && signupPassword !== signupConfirmPassword ? 'border-red-500' : 'border-gray-300 focus:border-[#004879]'}`}
              required
            />
          </div>

          <div 
            onClick={() => setShowPassword(!showPassword)}
            className="flex items-center gap-2 cursor-pointer select-none pb-1"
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
            className="w-full bg-[#004879] hover:bg-[#003355] text-white p-3 rounded font-medium text-sm transition-all shadow mt-3 cursor-pointer"
          >
            {loading ? 'Creating Account...' : 'Create Account & Continue'}
          </button>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-[#004879] hover:underline font-medium">
              &larr; Back to Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
