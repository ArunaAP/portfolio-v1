export default function Projects() {
  const projectList = [
    { id: 1, title: "Mathru", link: "#" },
    { id: 2, title: "SkillVerse", link: "#" },
    { id: 3, title: "Cyber Space", link: "#" },
    { id: 4, title: "Greenhouse Ms", link: "#" },
  ];

  return (
    <section className="py-20 bg-black text-white relative overflow-hidden bg-spotlight">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-20 relative">
          <p className="text-4xl font-bold text-gray-400 pl-20 leading-tight">
            A few
          </p>
          <p className="text-4xl font-bold text-gray-400 leading-tight">
            select
          </p>
          <h2 className="text-4xl font-bold text-white pl-20 leading-tight">
            Projects
          </h2>
        </div>

        {/* Projects List */}
        <div className="1">
          {projectList.map((p) => (
            <a
              key={p.id}
              href={p.link}
              className="flex items-center justify-between py-1 border-t border-gray-800 group relative"
            >
              {/* Project Title */}
              <div className="text-6xl font-bold group-hover:text-gray-300 pl-10 transition">
                {p.title}
              </div>

              {/* Project Number with label */}
              <div className="relative text-[10rem] font-bold text-zinc-900 group-hover:text-zinc-600 transition">
                {String(p.id).padStart(2, "0")}
                <span className="absolute text-sm uppercase font-light text-zinc-400 right-4 top-1/2 -translate-y-1/2">
                  Web Application
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Divider bottom */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <a
            href="#"
            className="px-4 py-2 border border-gray-700 rounded-md text-sm text-gray-400 hover:text-white hover:border-white transition"
          >
            More Projects ↗
          </a>
        </div>
      </div>
    </section>
  );
}
