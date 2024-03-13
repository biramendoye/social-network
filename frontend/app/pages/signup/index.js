<<<<<<< HEAD
import React, { useState } from 'react';
import Link from 'next/link';

export default function Signup() {
  const [formData, setFormData] = useState({
=======
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Signup.module.css'; // Adjust the import path as necessary

const steps = ['Basic Info', 'Profil Info', 'Login Details'];

export default function Signup() {
 const [formData, setFormData] = useState({
>>>>>>> sdakodo
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    dob: '',
    avatar: '',
    nickname: '',
    bio: '',
<<<<<<< HEAD
  });

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function registerSubmit(event) {
    event.preventDefault();

=======
 });

 const [currentStep, setCurrentStep] = useState(0);
 const [error, setError] = useState('');
 const [successMessage, setSuccessMessage] = useState('');

 useEffect(() => {
  document.body.style.display = 'flex';
  document.body.style.alignItems = 'center';
  document.body.style.justifyContent = 'center';
  document.body.style.minHeight = '100vh';
  document.body.style.overflow = 'hidden';
  document.body.style.background = '-webkit-linear-gradient(bottom, #0250c5, #d43f8d)';

    return () => {
      return () => {
        document.body.style.display = '';
        document.body.style.alignItems = '';
        document.body.style.justifyContent = '';
        document.body.style.minHeight = '';
        document.body.style.overflow = '';
        document.body.style.background = '';
     };
    };
 }, []);

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.files[0] });
  };

  const registerSubmit = async (event) => {
    // async function registerSubmit(event) {
    event.preventDefault();
>>>>>>> sdakodo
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
<<<<<<< HEAD
         data.append(key, formData[key]);
      }
     }

     
=======
        data.append(key, formData[key]);
      }
    }

>>>>>>> sdakodo
    try {
      const response = await fetch('http://localhost:11111/users/register', {
        method: 'POST',
        body: data,
      });
<<<<<<< HEAD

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

=======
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
>>>>>>> sdakodo
        if (errorResponse.error) {
          Object.keys(errorResponse.error).forEach(key => {
            errorMessage += `${errorResponse.error[key]} `;
          });
        } else {
          errorMessage += 'An error occurred during registration.';
        }
<<<<<<< HEAD

=======
>>>>>>> sdakodo
        setError(errorMessage);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setError('Error during registration');
    }
  }

<<<<<<< HEAD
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
=======
  return (
    
    <div className={styles.signupContainer}>

      <h2>            <header>Social Network  Signup Form</header>
</h2>
      {error && <div className={`${styles.error} ${styles.message}`}>{error}</div>}
      {successMessage && <div className={`${styles.success} ${styles.message}`}>{successMessage}</div>}

      <div className={styles.progressIndicator}>
        {steps.map((step, index) => (
          <div key={index} className={index === currentStep ? `${styles.active} ${styles.step}` : styles.step}>
            {step}
          </div>
        ))}
      </div>

      <form onSubmit={registerSubmit} encType="multipart/form-data">
        {currentStep === 0 && (
          <>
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
            <button type="button" onClick={nextStep}>Next</button>
          </>
        )}
        {currentStep === 1 && (
          <>
            <input
              type="text"
              name="nickname"
              placeholder="Nickname"
              value={formData.nickname}
              onChange={handleChange}
            />
            <input
              type="file"
              name="avatar"
              placeholder="Avatar/Image"
              onChange={handleFileChange}
            />
            <textarea
              name="bio"
              placeholder="About Me"
              value={formData.bio}
              onChange={handleChange}
            />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </>
        )}
        {currentStep === 2 && (
          <>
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
            <button type="button" onClick={prevStep}>Back</button>
            <button type="submit">Sign Up</button>
          </>
        )}
      </form>
      <p >Already have an account? <Link className={styles.signupLink} href="/signin">Sign in here</Link>.</p>
    </div>
 );
}
>>>>>>> sdakodo
