import Navbar from "@/components/Navbar";

export default function Skills() {
  return (
    <>
      {/* navbar */}
      <Navbar />

      <h1 className="lg:text-5xl text-4xl font-bold text-amber-100 text-center bg-violet-800 lg:pt-18 pt-14 lg:pb-1 pb-4">My technical skills</h1>

      <div className="lg:min-h-134 md:min-h-137 min-h-134 bg-violet-800 grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 lg:pb-1 md:pb-2 pb-7">

        {/* frontend skills main div */}
        <div className="flex justify-center items-center">
          <div className="w-98 border-4 border-amber-100 p-2 m-2 flex items-center flex-col text-amber-50 rounded-2xl  lg:min-h-90 md:min-h-80 lg:pb-1 md:pb-1 pb-8 lg:text-xl text-md shadow-amber-50 shadow "><h1 className="lg:text-3xl text-2xl font-bold pt-4 ">Frontend-skills</h1><ul className="list-disc">
            <li className="pt-4">HTML5</li>
            <li>CSS3</li>
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>React.js</li>
            <li>Next.js</li>
            <li>Bootstrap</li>
            <li>TailWind CSS</li>  
          </ul></div>
        </div>

        {/* backend skills main div */}
        <div className="flex justify-center items-center">
          <div className="w-98 border-4 border-amber-100 p-2 m-2 flex items-center flex-col text-amber-50 rounded-2xl lg:min-h-90 md:min-h-80 lg:pb-1 md:pb-1 pb-8 lg:text-xl text-md shadow-amber-50 shadow"><h1 className="lg:text-3xl text-2xl font-bold pt-4">Backend-skills</h1><ul className="list-disc">
            <li className="pt-4">Node.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
            <li>Mongoose</li>
            <li>REST APIs</li>
          </ul></div></div>

        {/* tools and others main div */}
        <div className="flex justify-center items-center">
          <div className="w-98 border-4 border-amber-100 p-2 m-2 flex items-center flex-col text-amber-50 rounded-2xl lg:min-h-90 md:min-h-80 lg:pb-1 md:pb-1 pb-8 lg:text-xl text-md shadow-amber-50 shadow"><h1 className="lg:text-3xl text-2xl font-bold pt-4">Tools and others</h1><ul className="list-disc">
            <li className="pt-4">Git</li>
            <li>GitHub</li>
            <li>VsCode</li>
            <li>FontAwesome</li>
            <li>Cloudinary</li>
            <li>Vercel/Render</li>
          </ul></div></div>

      </div>
    </>
  )
}
