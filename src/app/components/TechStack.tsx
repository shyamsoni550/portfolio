const techStack = {
  "Frontend": ["React", "Next.js", "TypeScript", "JavaScript"],
  "Backend & APIs": ["Python", "FastAPI", "Pydantic", "REST APIs", "Node.js", "Express"],
  "Data": ["PostgreSQL", "Supabase", "MongoDB", "Mongoose", "MySQL"],
  "Delivery & tools": ["GitHub", "Docker", "Postman"],
};

const TechStack = () => (
  <section id="techstack" className="section-pad scroll-mt-20 bg-[#151e1c]" aria-label="Technical skills">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="mb-9 max-w-2xl"><p className="section-kicker">Tools I use</p><h2 className="section-title">A practical full-stack toolkit</h2><p className="mt-4 leading-7 text-[#b8c5c2]">Technologies applied across shipped products, production websites, automation, and data reporting.</p></div>
      <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(techStack).map(([category, techs]) => <div key={category} className="border-t border-white/15 py-5 sm:px-5 sm:first:pl-0 sm:nth-[2]:border-l sm:nth-[2]:border-white/10 lg:border-l lg:first:border-l-0"><h3 className="text-base font-medium text-[#f3f1e9]">{category}</h3><ul className="mt-4 flex flex-wrap gap-2">{techs.map((tech) => <li key={tech} className="rounded-md border border-[#354840] border-t-[#62756d] bg-gradient-to-b from-[#263630] to-[#192320] px-2.5 py-1.5 font-mono text-xs text-[#b8c5c2] shadow-[0_3px_0_#0c1110,0_5px_10px_rgba(0,0,0,0.28)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#7bc8b4]/70 hover:from-[#30463d] hover:to-[#1c2925] hover:text-[#d1eee4] hover:shadow-[0_5px_0_#0c1110,0_11px_18px_rgba(123,200,180,0.18)] active:translate-y-0.5 active:shadow-[0_1px_0_#0c1110,0_2px_5px_rgba(0,0,0,0.25)]">{tech}</li>)}</ul></div>)}</div>
    </div>
  </section>
);

export default TechStack;
