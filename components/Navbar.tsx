"use client"
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [show, setShow] = useState(false)
  const handleShow = () => {
    if (show == false) {
      setShow(true)
    } else {
      setShow(false)
    }
  }

  return (
    <>
      {/* navbar */}
      <div className="bg-white-200 container-fluid w-full flex justify-between p-4">
        <img src="https://static.vecteezy.com/system/resources/thumbnails/065/754/945/small_2x/vibrant-letter-s-colorful-abstract-art-paint-splatter-png.png" alt="" style={{ height: "30px", width: "40px" }} />
        <div className='lg:block md:block sm:hidden hidden'>
          <Link href={'/'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Home</button></Link>
          <Link href={'/about'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">About</button></Link>
          <Link href={'/skills'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Skills</button></Link>
          <Link href={'/projects'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Projects</button></Link>
          <Link href={'/contact'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Contact</button></Link>
        </div>
        <button onClick={handleShow} className="text-amber-50 bg-violet-800 px-4 hover:text-violet-800 hover:bg-amber-50 text-2xl  items-center hover:cursor-pointer lg:hidden md:hidden sm:flex flex pb-2">⌂</button>
      </div>
      {show && <div className='bg-amber-50 lg:hidden md:hidden sm:block block'>
        <Link href={'/'}> <button className="bg-violet-600 text-white p-2  font-bold hover:bg-pink-700 w-full">Home</button></Link>
        <Link href={'/about'}> <button className="bg-violet-600 text-white p-2  font-bold hover:bg-pink-700 w-full">About</button></Link>
        <Link href={'/skills'}> <button className="bg-violet-600 text-white p-2  font-bold hover:bg-pink-700 w-full">Skills</button></Link>
        <Link href={'/projects'}> <button className="bg-violet-600 text-white p-2  font-bold hover:bg-pink-700 w-full">Projects</button></Link>
        <Link href={'/contact'}> <button className="bg-violet-600 text-white p-2  font-bold hover:bg-pink-700 w-full">Contact</button></Link>
      </div>}
    </>
  )
}
