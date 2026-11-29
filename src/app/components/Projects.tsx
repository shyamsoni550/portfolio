import Image from "next/image";

const projects = [
  {
    title: "India Pincode Lookup",
    description: "A two-way postal search: look up post offices by six-digit pincode or find pincodes by office name and district. FastAPI validates upstream postal data; the React interface handles search, loading, empty, and error states.",
    tech: ["Python", "FastAPI", "Pydantic", "React", "Vite", "Tailwind CSS"],
    github: "https://github.com/shyamsoni550/03_Pincode_lookup",
    demo: "https://frontend-sandy-one-92.vercel.app/",
    outcome: "Two-way search · bulk lookup up to 20 codes",
    image: "/images/pincode-lookup.png",
  },
  {
    title: "UserHub",
    description: "Authentication service covering registration, JWT login, email verification, and password resets, with expiring tokens and bcrypt password hashing.",
    tech: ["Next.js", "TypeScript", "MongoDB", "JWT", "Nodemailer"],
    github: "https://github.com/shyamsoni550/userhub-auth-nextjs",
    demo: "https://userhub-auth-nextjs.vercel.app/",
    outcome: "7 REST API endpoints",
    image: "/images/userhub.png",
  },
  {
    title: "Tide Information App",
    description: "A tide forecast interface using the World Tides API. Local storage caching keeps recent results available and reduces repeat API requests.",
    tech: ["React", "Vite", "REST API", "Local Storage"],
    github: "https://github.com/shyamsoni550/tide-app",
    demo: "https://tide-app-two.vercel.app/",
    outcome: "60% fewer repeat API calls",
    image: "/images/Tide-app.png",
  },
];

const Projects = () => (
  <section id="projects" className="section-pad scroll-mt-20 bg-[#101719]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_0.65fr] md:items-end">
        <div><p className="section-kicker">Selected work / 03</p><h2 className="section-title">Products built to solve real problems</h2></div>
        <p className="max-w-lg text-base leading-7 text-[#b8c5c2]">From user-facing SaaS to auth flows and API integrations. Each project includes a live build and code to inspect.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.title} className="group flex flex-col border border-white/10 bg-[#151e1c] transition-colors hover:border-white/20">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0c1110]"><Image src={project.image} alt={`${project.title} interface`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" /><span className="absolute left-3 top-3 bg-[#101719]/90 px-2 py-1 font-mono text-[11px] text-[#b9e2d5]">0{index + 1} / CASE STUDY</span></div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="font-mono text-xs text-[#7bc8b4]">{project.outcome}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight text-[#f3f1e9]">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#b8c5c2]">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-white/10 pt-4 font-mono text-xs text-[#8f9d99]">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              <div className="mt-5 flex gap-4 text-sm">{project.demo ? <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-[#b9e2d5] hover:text-white">Live project ↗</a> : <span className="text-[#8f9d99]">Live URL not listed</span>}<a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[#b8c5c2] hover:text-white">Source code ↗</a></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
