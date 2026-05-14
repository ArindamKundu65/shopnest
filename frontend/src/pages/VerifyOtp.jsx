import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/auth.css';

const VerifyOTP = () => {

  const navigate = useNavigate();

  const location = useLocation();

  const email = location.state?.email || '';

  const [otp, setOtp] = useState('');

  const [loading, setLoading] = useState(false);

  const verifyOTP = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const res = await fetch(
        'http://localhost:5000/api/auth/verify-otp',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            email,
            otp
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      // SAVE USER

      localStorage.setItem(
        'userInfo',
        JSON.stringify(data)
      );

      alert('Email verified successfully');

      navigate('/');

    } catch (error) {

      console.error(error);

      alert('Something went wrong');

    } finally {

      setLoading(false);

    }
  };



  const resendOTP = async () => {

    try {

      const res = await fetch(
        'http://localhost:5000/api/auth/resend-otp',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            email
          })
        }
      );

      const data = await res.json();

      alert(data.message);

    } catch (error) {

      console.error(error);

    }
  };



  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={verifyOTP}
      >

        <h2>Verify OTP</h2>

        <p>
          OTP sent to:
          <strong> {email}</strong>
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value)
          }
          required
        />

        <button type="submit">

          {
            loading
              ? 'Verifying...'
              : 'Verify OTP'
          }

        </button>

        <button
          type="button"
          onClick={resendOTP}
        >
          Resend OTP
        </button>

      </form>

    </div>
  );
};

export default VerifyOTP;