// 'use client';
// import Image from "next/image";
// import { FaFacebook, FaGoogle, FaGithub, FaRegEnvelope } from 'react-icons/fa';
// import {MdLockOutline} from 'react-icons/md'
// import Link from 'next/link';
// import { useState,useEffect } from 'react';
// export default function Home() {

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen py-2">
//       <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
//         <div className="bg-white rounded-2xl shadow-2xl flex w-2/3 max-w-4xl">
//         <div className="w-3/5 p-5">
//           <div className="text-left font-bold">
//             <span className="text-gray-500">SOCIAL</span> NETWORK
//           </div>

//           <div className="py-10">
//             <h2 className="text-3xl font-bold text-gray-500 mb-2">SIGN IN TO YOUR ACCOUNT</h2>
//             <div className="border-2 w-10 border-gray-500 inline-block mb-2"></div>
//             <div className="flex justify-center my-2">
//               <a href="#" className="border-2 border-gray-200 rounded-full p-3 mx-1">
//                 <FaFacebook className="text-sm"/>
//               </a>
//               <a href="#" className="border-2 border-gray-200 rounded-full p-3 mx-1">
//                 <FaGoogle className="text-sm"/>
//               </a>
//               <a href="#" className="border-2 border-gray-200 rounded-full p-3 mx-1">
//                 <FaGithub className="text-sm"/>
//               </a>
//             </div>
//             <p className="text-gray-400 my-3">or use your login identifiers</p>
//             <form onSubmit={loginSubmit}>
//             <div className="flex flex-col items-center">
//               <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
//                 <FaRegEnvelope className="text-gray-400 m-2"/>
//                 <input type="email" name="email" id="email" placeholder="Enter your email" className="bg-gray-100 outline-none text-sm flex-1"/>
//               </div>
//               <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
//                 <MdLockOutline className="text-gray-400 m-2"/>
//                 <input type="password" name="password" id="password" placeholder="Enter your password" className="bg-gray-100 outline-none text-sm flex-1"/>
//               </div>
//               <span style={{ color: 'red' }}>
//                     <ul style={{listStyleType:'square'}}>
//                       {error.map((err,index)=>(
//                         <li key={index}>{err}</li>
//                       ))}
//                     </ul>
//                     {/* {error} */}
//                     </span>
//               <div className="flex justify-between w-64 mb-5">
//                 <label className="flex items-center text-xs">
//                   <input type="checkbox" name="remember" className="mr-1"/>
//                   Remember me
//                 </label>
//                 <a href="#" className="text-xs">Forgot password?</a>
//               </div>

//               <button type="submit" className="border-2 border-gray-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-gray-500 hover:text-white">Sign In</button>
//             </div>
//             </form>
//           </div>

//         </div>
//         <div className="w-2/5 bg-gray-500 text-white rounded-tr-2xl rounded-br-2xl py-36 px">
//           <h2 className="text-3xl font-bold mb-2">SOCIAL NETWORK</h2>
//           <div className="border-2 w-10 border-white inline-block mb-2"></div>
//           <p className="mb-10 font-bold">welcome to the social network, Sign in but if you don't have an account please Sign up.</p>
//           <Link href="./signUp" className="border-2 border-white rounded-full px-12 py-2 inline-block font-semibold hover:bg-white hover:text-gray-500">Sign Up</Link>
//         </div>
//         </div>
//       </main>
//     </div>
//   );
// }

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
      <div
        className="container"
        style={{
          maxWidth: 400,
          margin: "50px auto",
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 8,
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)"
        }}
      >
        <h2 style={{ textAlign: "center" }}>Sign in</h2>
        <form  onSubmit={loginSubmit} method="POST" encType="multipart/form-data">
    <input
      type="email"
      name="email"
      placeholder="Email"
      required=""
      style={{
        width: "100%",
        padding: 10,
        marginBottom: 15,
        border: "1px solid #ccc",
        borderRadius: 5,
        boxSizing: "border-box"
      }}
    />
    <input
      type="password"
      name="password"
      placeholder="Password"
      required=""
      style={{
        width: "100%",
        padding: 10,
        marginBottom: 15,
        border: "1px solid #ccc",
        borderRadius: 5,
        boxSizing: "border-box"
      }}
    />
    <button
      type="submit"
      style={{
        width: "100%",
        padding: 10,
        backgroundColor: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: 5,
        cursor: "pointer"
      }}
    >
      Login
    </button>
  </form>
        {/* <form onSubmit={loginSubmit} method="POST" encType="multipart/form-data">
          <input
            type="email"
            name="email"
            placeholder="Email"
            required=""
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required=""
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="text"
            name="first_name"
            placeholder="First Name"
            required=""
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="text"
            name="last_name"
            placeholder="Last Name"
            required=""
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="date"
            name="dob"
            placeholder="Date of Birth"
            required=""
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="file"
            name="avatar"
            accept="image/*"
            placeholder="Avatar/Image"
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <input
            type="text"
            name="nickname"
            placeholder="Nickname"
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
          />
          <textarea
            name="about_me"
            placeholder="About Me"
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 15,
              border: "1px solid #ccc",
              borderRadius: 5,
              boxSizing: "border-box"
            }}
            defaultValue={""}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: 10,
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: 5,
              cursor: "pointer"
            }}
          >
            Sign Up
          </button>
        </form> */}
      </div>

    </>








  )



}

