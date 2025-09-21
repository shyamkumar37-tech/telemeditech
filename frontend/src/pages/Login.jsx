import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Login({ onLanguageChange }) {
  const { t, i18n } = useTranslation();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState(null);

  const requestOtp = async () => {
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      if (!res.ok) throw new Error('Failed to request OTP');
      setOtpSent(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const verifyOtp = async () => {
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'OTP verification failed');
      localStorage.setItem('token', data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message);
    }
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    if (onLanguageChange) onLanguageChange(lang);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h1>{t('login')}</h1>
      <label htmlFor="phone">{t('phone')}</label>
      <input
        id="phone"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: '100%', padding: 8, fontSize: 18, marginBottom: 10 }}
      />
      {!otpSent ? (
        <button onClick={requestOtp} style={{ minWidth: 44, minHeight: 44 }}>
          {t('submit')}
        </button>
      ) : (
        <>
          <label htmlFor="otp">{t('otp')}</label>
          <input
            id="otp"
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            style={{ width: '100%', padding: 8, fontSize: 18, marginBottom: 10 }}
          />
          <button onClick={verifyOtp} style={{ minWidth: 44, minHeight: 44 }}>
            {t('submit')}
          </button>
        </>
      )}
      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginTop: 20 }}>
        <label htmlFor="language-select">{t('language')}</label>
        <select
          id="language-select"
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          style={{ width: '100%', padding: 8, fontSize: 18 }}
        >
          <option value="en">{t('english')}</option>
          <option value="hi">{t('hindi')}</option>
          <option value="ta">{t('tamil')}</option>
          <option value="ml">{t('malayalam')}</option>
          <option value="pa">{t('punjabi')}</option>
        </select>
      </div>
    </div>
  );
}

export default Login;
