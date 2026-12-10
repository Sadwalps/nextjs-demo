import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>
        <Navbar />

        {/* Hero section */}
        <div className="bg-violet-800 h-167 flex justify-center items-center">
          <div className="text-amber-50 text-center" >
            <h1 className=" text-6xl ">Welcome</h1>
            <h3 className="text-4xl pt-2">Hi I'm a full stack developer</h3>
            <h4 className="text-2xl mt-2" >I build responsive, fast, and user-friendly web applications using modern technologies like React and the MERN stack</h4>
            <div className="flex justify-around pt-5">
              <Link href={'/about'}><button className="py-3 px-2 bg-amber-50 text-violet-800 text-xl font-bold hover:text-amber-50 hover:bg-violet-600 hover:shadow-amber-50">Expolre portfolio</button></Link>
              <Link href={'/contact'}> <button className="py-3 px-7 bg-amber-50 text-violet-800 text-xl font-bold hover:text-amber-50 hover:bg-violet-600 hover:shadow-amber-50">Contact</button></Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
