import Navbar from "@/components/Navbar";
import library from "@/public/library.png"
import imageGallery from "@/public/img-gallery.png"
import bmiCalc from "@/public/bmi-calculator.png"
import recipeSharing from "@/public/recipe-sharing.png"
import restaurant from "@/public/Restaurant.png"
import uberEatsClone from "@/public/uber-eats-clone.png"
export default function skills() {
    return (
        <>
            {/* navbar */}
            <Navbar />

            <div className="min-h-170 bg-violet-800 lg:pb-1 md:pb-2 pb-7">
                <h1 className="lg:text-5xl text-4xl font-bold text-amber-100 text-center bg-violet-800 lg:pt-14 pt-10 lg:pb-1 pb-4">My Projects</h1>

                {/* projects section first row */}
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 py-2 mt-8">
                    <div className="flex justify-center lg:px-0 md:px-0 px-1.5">
                        <div className=" border-2 border-amber-50 lg:w-150 md:w-100 w-150 text-center text-amber-50 shadow shadow-amber-50">
                            <img src={library.src} alt="" className="w-150" />
                            <h2 className="font-bold text-3xl">project name</h2>
                            <h4 className="lg:text-xl px-2 py-1.5">It is to showcase a collection of books, providing detailed information about library. And also include a contact page for user inquiries.</h4>
                            <div className="flex justify-between ">
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">Live Link</button><button></button>
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">GitHub Link</button><button></button>

                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center lg:mt-0 md:mt-0 mt-5 lg:px-0 md:px-0 px-1.5">
                        <div className=" border-2 border-amber-50  lg:w-150 md:w-100 w-150  text-center text-amber-50 shadow shadow-amber-50">
                            <img src={imageGallery.src} alt="" className="w-150" />
                            <h2 className="font-bold text-3xl">project name</h2>
                            <h4 className="lg:text-xl px-2 py-1.5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda dicta quos ipsa dignissimos quisquam pariatur! Voluptas, totam eius. Veniam, molestias!</h4>
                            <div className="flex justify-between ">
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">Live Link</button><button></button>
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">GitHub Link</button><button></button>

                            </div>
                        </div>
                    </div>

                </div>
                {/* projects section second row */}
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 py-2 ">
                    <div className="flex justify-center lg:px-0 md:px-0 px-1.5 ">
                        <div className=" border-2 border-amber-50 lg:w-150 md:w-100 w-150 text-center text-amber-50 shadow shadow-amber-50">
                            <img src={restaurant.src} alt="" className="w-150" />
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
                            <img src={uberEatsClone.src} alt="" className="w-150" />
                            <h2 className="font-bold text-3xl">project name</h2>
                            <h4 className="lg:text-xl px-2 py-1.5">Includes landing page and login/sign-up pages of Uber Eats website, providing a sleek and user-friendly interface for potential customers</h4>
                            <div className="flex justify-between ">
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">Live Link</button><button></button>
                                <button className="bg-amber-50 text-violet-800 hover:bg-violet-800 hover:text-amber-50 font-bold px-2 py-1 w-1/2">GitHub Link</button><button></button>

                            </div>
                        </div>
                    </div>

                </div>
                {/* projects section third row */}
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 py-2 ">
                    <div className="flex justify-center lg:px-0 md:px-0 px-1.5 ">
                        <div className=" border-2 border-amber-50 lg:w-150 md:w-100 w-150 text-center text-amber-50 shadow shadow-amber-50">
                            <img src={bmiCalc.src} alt="" className="w-150" />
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
                            <img src={recipeSharing.src} alt="" className="w-150" />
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
