import React, { useState } from 'react';
import Link from 'next/link';

export default function Signup() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    dob: '',
    avatar: '',
    nickname: '',
    bio: '',
  });

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function registerSubmit(event) {
    event.preventDefault();

    if (
      formData.email.trim() === '' ||
      formData.password.trim() === '' ||
      formData.firstname.trim() === '' ||
      formData.lastname.trim() === '' ||
      formData.dob.trim() === ''
    ) {
      setError('Please fill in all required fields');
      return;
    }
    const data = new FormData();
    for (const key in formData) {
      if (formData.hasOwnProperty(key)) {
         data.append(key, formData[key]);
      }
     }

     
    try {
      const response = await fetch('http://localhost:11111/users/register', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Registered:', data.user);
        setSuccessMessage('Registration successful!'); 
       
        setTimeout(() => {
          window.location.href = '/signin';
        }, 2000); 
      } else {
        const errorResponse = await response.json();
        console.error('Registration failed:', errorResponse);

        let errorMessage = 'Registration failed: ';

        if (errorResponse.error) {
          Object.keys(errorResponse.error).forEach(key => {
            errorMessage += `${errorResponse.error[key]} `;
          });
        } else {
          errorMessage += 'An error occurred during registration.';
        }

        setError(errorMessage);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setError('Error during registration');
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      {error && <div className="error">{error}</div>}
      {successMessage && <div className="success">{successMessage}</div>} {/* Display success message */}

      <form onSubmit={registerSubmit} enctype="multipart/form-data">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={formData.firstname}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={formData.lastname}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dob"
          placeholder="Date of Birth"
          value={formData.dob}
          onChange={handleChange}
          required
        />
        <input
          type="file"
          name="avatar"
          placeholder="Avatar/Image"
          onChange={handleChange}
        />
        <input
          type="text"
          name="nickname"
          placeholder="Nickname"
          value={formData.nickname}
          onChange={handleChange}
        />
        <textarea
          name="bio"
          placeholder="About Me"
          value={formData.bio}
          onChange={handleChange}
        />
        <button type="submit">Sign Up</button>
      </form>
      <p className="signup-link">Already have an account? <Link href="/signin">Sign in here</Link>.</p>
    </div>
  );
}
