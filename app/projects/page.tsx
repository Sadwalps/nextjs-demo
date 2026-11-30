import Link from "next/link";

export default function skills() {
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
                <h1 className="lg:text-5xl text-4xl font-bold text-amber-100 text-center bg-violet-800 lg:pt-14 pt-10 lg:pb-1 pb-4">My Projects</h1>

                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 py-2 mt-8">
                    <div className="flex justify-center lg:px-0 md:px-0 px-1.5">
                    <div className=" border-2 border-amber-50 lg:w-150 md:w-100 w-150 text-center text-amber-50 shadow shadow-amber-50">
                        <img src="https://i.pinimg.com/736x/d7/af/50/d7af50115b10595c2c10c56b9567cdd0.jpg" alt=""  className="w-150"/>
                        <h2 className="font-bold text-3xl">project name</h2>
                        <h4 className="lg:text-xl px-2 py-1.5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda dicta quos ipsa dignissimos quisquam pariatur! Voluptas, totam eius. Veniam, molestias!</h4>
                        <div className="flex justify-between ">
                            <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">Live Link</button><button></button>
                            <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">GitHub Link</button><button></button>

                        </div>
                    </div>
                    </div>

                   <div className="flex justify-center lg:mt-0 md:mt-0 mt-5 lg:px-0 md:px-0 px-1.5">
                    <div className=" border-2 border-amber-50  lg:w-150 md:w-100 w-150  text-center text-amber-50 shadow shadow-amber-50">
                        <img src="https://i.pinimg.com/736x/d7/af/50/d7af50115b10595c2c10c56b9567cdd0.jpg" alt=""  className="w-150"/>
                        <h2 className="font-bold text-3xl">project name</h2>
                        <h4 className="lg:text-xl px-2 py-1.5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda dicta quos ipsa dignissimos quisquam pariatur! Voluptas, totam eius. Veniam, molestias!</h4>
                        <div className="flex justify-between ">
                            <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">Live Link</button><button></button>
                            <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">GitHub Link</button><button></button>

                        </div>
                    </div>
                    </div>

                </div>
                

            </div>
        </>
    )
}
