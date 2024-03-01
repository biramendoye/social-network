// pages/signin/index.js

import React, { useState } from 'react';
import Link from 'next/link';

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
        const responseData = await response.json();
        console.log('Server response:', responseData); // Log the full response
        
        const token = responseData.token; // Assuming the token is returned directly under 'token' key
        console.log('connected:', token);
        
        // Save token to local storage
        localStorage.setItem('token', token);
        
        // Redirect to homepage after successful login
        window.location.href = '/';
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
      <div className="signin-container">
        <h2>Sign in</h2>
        {error.length > 0 && (
          <div className="signin-error-container">
            {error.map((errorMsg, index) => (
              <p key={index} className="signin-error-message">{errorMsg}</p>
            ))}
          </div>
        )}
        <form onSubmit={loginSubmit} className="signin-form">
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>
        </form>
        <p className="signup-link">Don't have an account? <Link href="/signup">Sign up here</Link>.</p>
      </div>
    </>
  );
}
