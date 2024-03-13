<<<<<<< HEAD
// pages/signin/index.js

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
=======
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Signin.module.css'; 
import useBodyStyling from './bodyStyling'; 

>>>>>>> sdakodo

export let userinfo ={}

export default function Signin() {
<<<<<<< HEAD
  const [error, setError] = useState([]);

  async function loginSubmit(event) {
=======
 const [error, setError] = useState([]);
 useBodyStyling(); 


 async function loginSubmit(event) {
>>>>>>> sdakodo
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
        console.log('Server response:', responseData); 
        // console.log(responseData.user);
        userinfo=responseData.user
        const token = responseData.authentication_token.token;      
        
        localStorage.setItem('token', token);
       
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
<<<<<<< HEAD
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
=======
 }

 return (
  <>
       <div className={styles.signinContainer}>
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
>>>>>>> sdakodo
}
