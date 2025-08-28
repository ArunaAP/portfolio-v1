import React from "react";
import Noise from "./Noise"; // using your noise component

function Skills() {
  return (
    <section className="relative bg-black text-white min-h-screen flex items-center pr-40 py-16 bg-spotlight">
      {/* Background watermark */}
      <h2 className="absolute text-[12rem] font-extrabold text-white opacity-5 right-10 top-1/4 select-none">
        Skills
      </h2>

      <div className="grid grid-cols-2 gap-20 w-full">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center relative">
          <div className="relative w-110 h-140 bg-neutral-800 overflow-hidden"></div>
          <div className="absolute left-70 top-15 select-none">
            <h3 className="text-6xl font-bold leading-snug text-zinc-500 ">
              <span className="pl-15">
                Used by <br />
              </span>
              <span className="font-bold text-white">my hands</span> <br />
              <span className="pl-15">and mind</span>
            </h3>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="grid grid-cols-3 gap-10 text-sm">
          {/* Languages */}
          <div>
            <h4 className="font-bold mb-4">LANGUAGES</h4>
            <ul className="space-y-2 text-gray-300">
              <li>HTML</li>
              <li>CSS</li>
              <li>SASS/SCSS</li>
              <li>Vanilla Javascript</li>
              <li>Typescript</li>
              <li>Solidity</li>
            </ul>
          </div>

          {/* Frameworks */}
          <div>
            <h4 className="font-bold mb-4">FRAMEWORKS/LIBRARIES/OTHERS</h4>
            <ul className="space-y-2 text-gray-300">
              <li>React.js</li>
              <li>Next.js</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>Jest</li>
              <li>React Testing Library</li>
              <li>GSAP</li>
              <li>Web3</li>
              <li>Three.js</li>
              <li>Redux</li>
              <li>React Query</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>

          {/* Special */}
          <div className="col-span-3 mt-10">
            <h4 className="font-bold mb-4">SPECIAL</h4>
            <p className="text-gray-300">Googling 😜</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
