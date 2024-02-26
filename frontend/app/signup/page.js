'use client';

import Image from "next/image";
import { FaRegEnvelope } from 'react-icons/fa';
import {MdLockOutline} from 'react-icons/md'
import { IoPersonSharp ,IoDocumentTextSharp} from "react-icons/io5";
import { CgCalendarDates } from "react-icons/cg";
import Link from 'next/link';





export default function SignUp() {

  async function registerSubmit(event) {
    event.preventDefault()
 
    const formData = new FormData(event.currentTarget)

    const data = {
      email: formData.get("email"),
      firstname : formData.get("firstname"),
      lastname : formData.get("lastname"),
      password: formData.get("password"),
      repeatpassword: formData.get("repeatpassword"),
    }

    console.log(data);
    try {
        const response = await fetch('http://localhost:11111/users/register', {
          method: 'POST',
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        })

        if (response.ok) {
         let token = response.json()
          console.error('Registed:', token);

        } else {
          console.error('Register failed');
        }
      } catch (error) {
            console.error('Error during login:', error);
          }
          
  }


  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <div className="bg-white rounded-2xl shadow-2xl flex w-2/3 max-w-4xl">
        <div className="w-3/5 p-5">
          <div className="text-left font-bold">
            <span className="text-gray-500">SOCIAL</span> NETWORK
          </div>
          <div className="py-10">
            <h2 className="text-3xl font-bold text-gray-500 mb-2">SIGN UP FOR A NEW ACCOUNT</h2>
            <div className="border-2 w-10 border-gray-500 inline-block mb-2"></div>

            <form onSubmit={registerSubmit}>
                <div className="flex flex-col items-center">
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <FaRegEnvelope className="text-gray-400 m-2"/>
                    <input type="email" name="email" id="email" placeholder="Email" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <IoPersonSharp className="text-gray-400 m-2"/>
                    <input type="text" name="firstname" id="firstname" placeholder="First Name" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <IoPersonSharp className="text-gray-400 m-2"/>
                    <input type="text" name="lastname" id="lastname" placeholder="Last Name" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <CgCalendarDates className="text-gray-400 m-2"/>
                    <input type="date" name="date" id="date"  className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>

                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <MdLockOutline className="text-gray-400 m-2"/>
                    <input type="password" name="password" id="password" placeholder="Password" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <MdLockOutline className="text-gray-400 m-2"/>
                    <input type="password" name="repeatpassword" id="repeatpassword" placeholder="Repeat password" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <IoPersonSharp className="text-gray-400 m-2"/>
                    <input type="text" name="nickname" id="nickname" placeholder="Nickname" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    
                    <input type="file" name="avatar" id="avatar"  className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <div className="bg-gray-100 w-64 p-2 flex items-center mb-3">
                    <IoDocumentTextSharp className="text-gray-400 m-2"/>
                    <textarea type="text" name="aboutMe" id="aboutMe" placeholder="About me" className="bg-gray-100 outline-none text-sm flex-1"/>
                  </div>
                  <span></span>
                  <button className="border-2 border-gray-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-gray-500 hover:text-white">Sign Up</button>
                </div>
            </form>
          </div>
        </div>
        <div className="w-2/5 bg-gray-500 text-white rounded-tr-2xl rounded-br-2xl py-36 px">
          <h2 className="text-3xl font-bold mb-2">SOCIAL NETWORK</h2>
          <div className="border-2 w-10 border-white inline-block mb-2"></div>
          <p className="mb-10 font-bold">welcome to the social network, Sign up but if you  have an account Sign in.</p>
          <Link href="/" className="border-2 border-white rounded-full px-12 py-2 inline-block font-semibold hover:bg-white hover:text-gray-500">Sign In</Link>
        </div>
        </div>
      </main>
    </div>
  );
}
