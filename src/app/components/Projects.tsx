import Image from "next/image";

const projects = [
  {
    title: "India Pincode Lookup",
    description: "Search by postal code or office name, narrow area results by district, or look up up to 20 codes at once. FastAPI validates upstream postal data before React displays it.",
    tech: ["Python", "FastAPI", "Pydantic", "React", "Vite", "Tailwind CSS"],
    github: "https://github.com/shyamsoni550/india-pincode-lookup",
    demo: "https://frontend-sandy-one-92.vercel.app/",
    outcome: "Two-way search · bulk lookup for up to 20 codes",
    image: "/images/pincode-lookup.png",
    imageAlt: "Pincode search form in its initial state",
  },
  {
    title: "UserHub",
    description: "Authentication service covering registration, JWT login, email verification, and password resets, with expiring tokens and bcrypt password hashing.",
    tech: ["Next.js", "TypeScript", "MongoDB", "JWT", "Nodemailer"],
    github: "https://github.com/shyamsoni550/userhub-auth-nextjs",
    demo: "https://userhub-auth-nextjs.vercel.app/",
    outcome: "Email verification · expiring reset tokens",
    image: "/images/userhub.png",
    imageAlt: "UserHub authentication interface",
  },
  {
    title: "Tide Tracker",
    description: "A coastal dashboard for modeled tide levels, waves, and weather, with three-day forecasts, activity guidance, and saved locations tied to user accounts.",
    tech: ["React", "Supabase", "Open-Meteo Marine API"],
    github: "https://github.com/shyamsoni550/tide-app",
    demo: "https://tide-app-two.vercel.app/",
    outcome: "Three-day marine forecasts",
    image: "/images/Tide-app.png",
    imageAlt: "Tide Tracker coastal forecast dashboard",
  },
];

const Projects = () => (
  <section id="projects" className="section-pad scroll-mt-20 bg-[#101719]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_0.65fr] md:items-end">
        <div><p className="section-kicker">Selected work / 03</p><h2 className="section-title">Products built to solve real problems</h2></div>
        <p className="max-w-lg text-base leading-7 text-[#b8c5c2]">Backend systems, authentication, and marine data. Explore a live build or inspect the source.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.title} className={`group flex flex-col border border-white/10 bg-[#151e1c] transition-colors hover:border-white/20 ${index === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div className={`relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0c1110] ${index === 0 ? "lg:aspect-auto lg:min-h-[360px] lg:border-b-0 lg:border-r" : ""}`}><Image src={project.image} alt={project.imageAlt} fill sizes={index === 0 ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 1024px) 100vw, 45vw"} className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" /></div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-2xl font-medium tracking-tight text-[#f3f1e9]">{project.title}</h3>
              <p className="mt-2 font-mono text-xs leading-5 text-[#7bc8b4]">{project.outcome}</p>
              <p className="mt-3 flex-1 text-base leading-6 text-[#b8c5c2]">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-white/10 pt-4 font-mono text-xs text-[#8f9d99]">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              <div className="mt-auto flex flex-wrap gap-x-5 pt-5 text-sm">{project.demo ? <a href={project.demo} aria-label={`Try ${project.title}`} target="_blank" rel="noopener noreferrer" className="py-2 text-[#b9e2d5] underline underline-offset-4 hover:text-white">Try project ↗</a> : <span className="py-2 text-[#8f9d99]">Live URL not listed</span>}<a href={project.github} aria-label={`View source for ${project.title}`} target="_blank" rel="noopener noreferrer" className="py-2 text-[#b8c5c2] underline underline-offset-4 hover:text-white">View source ↗</a></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
