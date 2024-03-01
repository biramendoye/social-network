// 'use client';
// import Image from "next/image";
// import { FaRegEnvelope } from 'react-icons/fa';
// import {MdLockOutline} from 'react-icons/md'
// import { IoPersonSharp ,IoDocumentTextSharp} from "react-icons/io5";
// import { CgCalendarDates } from "react-icons/cg";
// import Link from 'next/link';


// export default function SignUp() {

  
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen py-2">
//       <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
//         <div className="bg-white rounded-2xl shadow-2xl flex w-2/3 max-w-4xl">
//         <div className="w-3/5 p-5">
//           <div className="text-left font-bold">
//             <span className="text-gray-500">SOCIAL</span> NETWORK
//           </div>
//           <div className="py-10">
//             <h2 className="text-3xl font-bold text-gray-500 mb-2">SIGN UP FOR A NEW ACCOUNT</h2>
//             <div className="border-2 w-10 border-gray-500 inline-block mb-2"></div>
//             <form >
//                 <div className="flex flex-col items-center">
                  
//                     <div className={emailClass}>
//                       <FaRegEnvelope className="text-gray-400 m-2"/>
//                       <input type="email" name="email" id="email" placeholder="Email" className="bg-gray-100 outline-none text-sm flex-1" value={field1} onChange={(e) => setField1(e.target.value)}/>
//                       <div className="text-red-500">*</div>
//                     </div>
                  
//                   <div className={firstnameClass}>
//                     <IoPersonSharp className="text-gray-400 m-2"/>
//                     <input type="text" name="firstname" id="firstname" placeholder="First Name" className="bg-gray-100 outline-none text-sm flex-1" value={field2} onChange={(e) => setField2(e.target.value)}/>
//                     <div className="text-red-500">*</div>
//                   </div>
//                   <div className={lastnameClass}>
//                     <IoPersonSharp className="text-gray-400 m-2"/>
//                     <input type="text" name="lastname" id="lastname" placeholder="Last Name" className="bg-gray-100 outline-none text-sm flex-1" value={field3} onChange={(e) => setField3(e.target.value)}/>
//                     <div className="text-red-500">*</div>
//                   </div>
//                   <div className={date}>
//                     <CgCalendarDates className="text-gray-400 m-2"/>
//                     <input type="date" name="date" id="date"  className="bg-gray-100 outline-none text-sm flex-1" value={field4} onChange={(e) => setField4(e.target.value)} max={new Date().toISOString().split('T')[0]}/>
//                     <div className="text-red-500">*</div>
//                   </div>
//                   <div className={passwordClass}>
//                     <MdLockOutline className="text-gray-400 m-2"/>
//                     <input type="password" name="password" id="password" placeholder="Password" className="bg-gray-100 outline-none text-sm flex-1" value={field5} onChange={(e) => setField5(e.target.value)}/>
//                     <div className="text-red-500">*</div>
//                   </div>
                 
//                   <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
//                     <IoPersonSharp className="text-gray-400 m-2"/>
//                     <input type="text" name="nickname" id="nickname" placeholder="Nickname" className="bg-gray-100 outline-none text-sm flex-1"/>
//                   </div>
//                   <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    
//                     <input type="file" name="avatar" id="avatar"  className="bg-gray-100 outline-none text-sm flex-1"  />
//                   </div>
//                   <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
//                     <IoDocumentTextSharp className="text-gray-400 m-2"/>
//                     <textarea type="text" name="aboutMe" id="aboutMe" placeholder="About me" className="bg-gray-100 outline-none text-sm flex-1"/>
//                   </div>
//                   <span style={{ color: 'red' }}>
//                     <ul style={{listStyleType:'square'}}>
//                       {backerror.map((err,index)=>(
//                         <li key={index}>{err}</li>
//                       ))}
//                     </ul>
//                     {/* {backerror} */}
//                     </span>
//                   {error && <p style={{ color: 'red', position: 'fixed', top: '50%', left: '55%', transform: 'translate(-50%, -50%)', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.2)' }}>{error}</p>}
//                   <button className="border-2 border-gray-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-gray-500 hover:text-white">Sign Up</button>
//                 </div>
//                       <style jsx>{`
//                         .error {
//                           border: 1px solid red;
//                         }
//                       `}</style>
//               </form>
//           </div>
//         </div>
//         <div className="w-2/5 bg-gray-500 text-white rounded-tr-2xl rounded-br-2xl py-36 px">
//           <h2 className="text-3xl font-bold mb-2">SOCIAL NETWORK</h2>
//           <div className="border-2 w-10 border-white inline-block mb-2"></div>
//           <p className="mb-10 font-bold">welcome to the social network, Sign up but if you  have an account Sign in.</p>
//           <Link href="/signIn" className="border-2 border-white rounded-full px-12 py-2 inline-block font-semibold hover:bg-white hover:text-gray-500">Sign In</Link>
//         </div>
//         </div>
//       </main>
//     </div>
//   );
// }
import React, { useState } from 'react';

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
        // Optionally redirect to signin page after successful registration
        // window.location.href = '/signin';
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
    <div className="container">
      <h2 style={{ textAlign: 'center' }}>Sign Up</h2>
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
    </div>
  );
}
