import Link from "next/link";


export default function Contact  () {
  return (
   <>
   {/* navbar */}
            <div className="bg-white-200 container-fluid w-full flex justify-between p-4">
                <img src="https://static.vecteezy.com/system/resources/thumbnails/065/754/945/small_2x/vibrant-letter-s-colorful-abstract-art-paint-splatter-png.png" alt="" style={{ height: "30px", width: "40px" }} />
                <div>
                    <Link href={'/'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Home</button></Link>
                    <Link href={'/about'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">About</button></Link>
                    <Link href={'/skills'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Skills</button></Link>
                    <Link href={'/projects'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Projects</button></Link>
                    <Link href={'/contact'}> <button className="bg-violet-800 text-white p-2 ms-2 font-bold hover:bg-pink-700 ">Contact</button></Link>
                </div>
            </div>

             <div className="min-h-170 bg-violet-800">
               <h1 className="lg:text-5xl text-4xl font-bold text-amber-100 text-center bg-violet-800 lg:pt-14 pt-10 lg:pb-1 pb-4">Get In Touch</h1>

               <div className="flex justify-center items-center mt-11 ">
                <div className=" border-4 rounded-xl border-amber-50 p-5 shadow-amber-50 flex justify-center items-center flex-col lg:w-150 md:w-130 w-90  lg:h-105 md:h-95 h-90 ">
                  <input type="text" className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl" placeholder="Your Name" />
                   <input type="text" className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl lg:mt-7 md:mt-5 mt-3" placeholder="Your Email" />
                   <textarea name="" id=""  className="lg:w-100 md:w-100 w-80 px-2 py-1.5 border-5 border-violet-500 bg-amber-50 text-violet-700 font-bold rounded-xl lg:mt-7 md:mt-5 mt-3" placeholder="Message"></textarea>

                   <button className="bg-amber-50 text-violet-800 font-bold text-xl px-7 py-1.5 rounded lg:mt-7 md:mt-5 mt-3 hover:text-amber-50 hover:bg-violet-600 cursor-pointer " >Sent</button>
                  
                </div>

               </div>
             </div>

   </>
  )
}

