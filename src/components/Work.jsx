import React, { useState } from "react";

function Work() {
  const [selected, setSelected] = useState("hashbaze");

  const items = [
    { id: "hashbaze", title: "Hashbaze" },
    { id: "embryo", title: "The Embryo, SLT R&D." },
  ];
  const items1 = [{ id: "bsc", title: "BSc. Software Engineering" }];

  return (
    <section className="relative bg-black min-h-screen text-white px-50 py-50 overflow-hidden bg-spotlight">
      {/* Background watermark */}
      <h2 className="absolute text-[12rem] pl-10 font-extrabold text-white-800 opacity-5 top-1/3 left-0">
        work & edu
      </h2>

      <div className="relative grid grid-cols-2 gap-20 z-10">
        {/* LEFT SIDE (menu) */}
        <div className="space-y-6">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`block text-left w-md text-4xl font-bold transition px-4 py-2  
                ${
                  selected === item.id
                    ? "bg-zinc-800 "
                    : "text-white-100 opacity-20 hover:text-white"
                }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* RIGHT SIDE (content) */}
        <div className="space-y-6 text-gray-300  space-x-10">
          {selected === "hashbaze" && (
            <div>
              <h3 className="text-xl font-semibold text-white">Hashbaze</h3>
              <p className="mt-3">
                Developed web-based applications for clients. Focused on backend
                development with additional experience in frontend tasks.
                Proficient in Node.js, Next.js, React.js, MongoDB, and Firebase.
              </p>
              <p className="text-gray-400 mt-3">
                Jan 2024 – Aug 2024 <br />
                Trainee Software Engineer <br />
                Colombo, Sri Lanka <br />
                <a
                  href="https://hashbaze.com"
                  className="text-purple-400 underline"
                >
                  https://hashbaze.com
                </a>
              </p>
            </div>
          )}

          {selected === "embryo" && (
            <div>
              <h3 className="text-xl font-semibold text-white">
                The Embryo, SLT R&D.
              </h3>
              <p className="mt-3">
                Worked on innovative research and development projects at SLT
                R&D. Contributed to early-stage product incubation and technical
                feasibility analysis.
              </p>
              <p className="text-gray-400 mt-3">
                Period: 2023 <br />
                Role: Research Intern <br />
                Location: Colombo, Sri Lanka
              </p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {items1.map((item) => (
            <button
              key={item.id}
              className={`block text-left w-full text-4xl font-bold transition px-4 py-2 rounded 
                ${
                  selected === item.id
                    ? " text-white"
                    : "text-white opacity-50 hover:text-white"
                }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white">
            BSc. Software Engineering
          </h3>
          <p className="mt-3">
            BSc (Hons) in Information Technology Specializing in Software
            Engineering.
          </p>
          <p className="text-gray-400 mt-3">
            Sep 2020 – Sep 2024 <br />
            Sri Lanka Institute of Information Technology (SLIIT) <br />
            Malabe, Sri Lanka
          </p>
        </div>
      </div>
    </section>
  );
}

export default Work;
