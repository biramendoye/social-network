// 'use client';
// import Image from "next/image";
// import { FaRegEnvelope } from 'react-icons/fa';
// import {MdLockOutline} from 'react-icons/md'
// import { IoPersonSharp ,IoDocumentTextSharp} from "react-icons/io5";
// import { CgCalendarDates } from "react-icons/cg";
// import Link from 'next/link';
// import { useState,useEffect } from 'react';
// import classNames from 'classnames';
// export default function SignUp() {
//   const [field1, setField1] = useState('');
//   const [field2, setField2] = useState('');
//   const [field3, setField3] = useState('');
//   const [field4, setField4] = useState('');
//   const [field5, setField5] = useState('');
//   const [error, setError] = useState('');
//   const [backerror, setBackError] = useState([]);
//   async function registerSubmit(event) {
//     event.preventDefault()
   
//     const formData = new FormData(event.currentTarget)
//     const data = {
//       email: formData.get("email"),
//       firstname : formData.get("firstname"),
//       lastname : formData.get("lastname"),
//       dob : formData.get("date"),
//       password: formData.get("password"),
//       nickname : formData.get("nickname"),
//       avatar: formData.get("avartar"),
//       bio: formData.get("aboutMe"),
//     }
    
//      if (formData.get("email").trim() === '' || formData.get("firstname").trim() === '' || formData.get("lastname").trim() === '' || formData.get("password").trim() === '' || formData.get("date").trim() === '') {
//       console.log('input riquired');
//       setError('Please fill in all required fields');
//       return;
//     }
    
//     console.log(data);
//     try {
//         const response = await fetch('http://localhost:11111/users/register', {
//           method: 'POST',
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(data),
//         })
//         if (response.ok) {
//          let token = response.json()
//           console.error('Registed:', token);
          
//           window.location.href='./signIn'

//         } else {
//           const errorResponse = await response.json();
//          let errorMessage =[]
//         if (typeof  errorResponse.error==='object'){
//           for (const key in errorResponse.error){
//             errorMessage.push(`${key} ${errorResponse.error[key]}`)
//           }
//         }else if (errorResponse.error.isArray){
//           errorResponse.error.forEach(elm => {
//             errorMessage.push(elm)
//           });
//         }else if (typeof  errorResponse.error==='string'){
//           errorMessage.push(errorResponse.error)
          
//         }
        
//           console.error('Login failed:', errorResponse.error);
//           console.log(errorMessage);
//           setBackError(errorMessage);
//         }
        
//       } catch (error) {
//             console.error('Error during registration:', error);
//           }
          
//   }
//   const emailClass = classNames('bg-gray-100 w-64 p-2 flex items-center mb-3', { 'error': error && field1.trim() === '' })
//   const firstnameClass = classNames('bg-gray-100 w-64 p-2 flex items-center mb-3', { 'error': error && field2.trim() === '' })
//   const lastnameClass = classNames('bg-gray-100 w-64 p-2 flex items-center mb-3', { 'error': error && field3.trim() === '' })
//   const date = classNames('bg-gray-100 w-64 p-2 flex items-center mb-3', { 'error': error && field4.trim() === '' })
//   const passwordClass = classNames('bg-gray-100 w-64 p-2 flex items-center mb-3', { 'error': error && field5.trim() === '' })
  
//   useEffect(() => {
//     const timeoutId = setTimeout(() => setError(''), 3000);
//     return () => clearTimeout(timeoutId);
//   }, [error]);
  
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
//             <form onSubmit={registerSubmit}>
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


export default function Signin() {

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
<h2 style={{ textAlign: "center" }}>Sign Up</h2>
        <form onSubmit={loginSubmit} method="POST" encType="multipart/form-data">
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
        </form>
 
</div>
        
      </>
  
  
  
  
  
  
  
  
    )
  
  
  
  }
  
















