"use client"
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function Contact() {
  const [contactDetails, setContactDetails] = useState({
    name: "",
    email: "",
    message: ""
  })
  console.log(contactDetails);

  const handleSent = () => {
    const { name, email, message } = contactDetails
    console.log(name, email, message);

    if (!name || !email || !message) {
      alert(`Fill the form completely`)
    } else {
      alert(`Message sent successfully`)
      setTimeout(() => {
        handleCancel()
      }, 1000)
    }
  }

  const handleCancel = () => {
    setContactDetails({
      name: "",
      email: "",
      message: ""
    })
  }

  return (
    <>
      {/* navbar */}
      <Navbar />

      <div className="min-h-165 bg-violet-800">
        <h1 className="lg:text-5xl text-4xl font-bold text-amber-100 text-center bg-violet-800 lg:pt-14 pt-10 lg:pb-1 pb-4">Get In Touch</h1>

        <div className="flex justify-center items-center lg:mt-11 md:mt-8 mt-5 ">
          <div className=" border-4 rounded-xl border-amber-50 p-5 shadow-amber-50 flex justify-center items-center flex-col lg:w-150 md:w-130 w-90  lg:h-105 md:h-95 h-90 ">
            <input value={contactDetails.name} onChange={(e) => setContactDetails({ ...contactDetails, name: e.target.value })} type="text" className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl" placeholder="Your Name" />
            <input value={contactDetails.email} onChange={(e) => setContactDetails({ ...contactDetails, email: e.target.value })} type="text" className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl lg:mt-7 md:mt-5 mt-3" placeholder="Your Email" />
            <textarea value={contactDetails.message} onChange={(e) => setContactDetails({ ...contactDetails, message: e.target.value })} name="" id="" className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl lg:mt-7 md:mt-5 mt-3" placeholder="Message"></textarea>

            <button onClick={handleSent} className="bg-amber-50 text-violet-800 font-bold text-xl lg:w-98 md:w-98 w-78 px-2 py-1.5 rounded lg:mt-7 md:mt-5 mt-3 hover:text-amber-50 hover:bg-violet-600 cursor-pointer " >Sent</button>
            <button onClick={handleCancel} className="bg-amber-50 text-violet-800 font-bold text-xl lg:w-98 md:w-98 w-78 px-2 py-1.5 rounded lg:mt-5 md:mt-5 mt-3 hover:text-amber-50 hover:bg-violet-600 cursor-pointer " >Cancel</button>
          </div>
        </div>

      </div>
    </>
  )
}

