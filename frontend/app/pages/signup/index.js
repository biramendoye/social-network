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

    try {
      const response = await fetch('http://localhost:11111/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstname: formData.firstname,
          lastname: formData.lastname,
          dob: formData.dob,
          avatar: formData.avatar,
          nickname: formData.nickname,
          bio: formData.bio,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Registered:', data.user);
         window.location.href = '/signin';
      } else {
        const errorResponse = await response.json();
        console.error('Registration failed:', errorResponse);
        setError('Registration failed');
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
      <form onSubmit={registerSubmit}>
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
      <p className="signup-link">Already have an account? <Link href="/signup">Sign in here</Link>.</p>

    </div>
  );
}
