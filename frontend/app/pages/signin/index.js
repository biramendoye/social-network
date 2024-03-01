// pages/signin/index.js

import React, { useState } from 'react';

export default function Signin() {
  const [error, setError] = useState([]);

  async function loginSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = {
      email: formData.get("email"),
      password: formData.get("password")
    };

    try {
      const response = await fetch('http://localhost:11111/users/login', {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const token = await response.json();
        console.log('connected:', token);
        window.location.href = '/'; // Redirect to homepage after successful login
      } else {
        const errorResponse = await response.json();
        let errorMessage = [];

        if (typeof errorResponse.error === 'object') {
          for (const key in errorResponse.error) {
            errorMessage.push(`${key} ${errorResponse.error[key]}`);
          }
        } else if (Array.isArray(errorResponse.error)) {
          errorResponse.error.forEach(elm => {
            errorMessage.push(elm);
          });
        } else if (typeof errorResponse.error === 'string') {
          errorMessage.push(errorResponse.error);
        }

        console.error('Login failed:', errorResponse.error);
        console.log(errorMessage);
        setError(errorMessage);
      }
    } catch (error) {
      console.error('Error during login:', error);
    }
  }

  return (
    <>
      <div style={{ maxWidth: '400px', margin: '50px auto', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ textAlign: 'center' }}>Sign in</h2>
        {error.length > 0 && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            {error.map((errorMsg, index) => (
              <p key={index}>{errorMsg}</p>
            ))}
          </div>
        )}
        <form onSubmit={loginSubmit} style={{ marginTop: '20px' }}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Login</button>
        </form>
      </div>
    </>
  );
}
