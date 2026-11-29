const techStack = {
  "Frontend": ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  "Backend & APIs": ["Node.js", "Express", "Python", "REST APIs", "JWT"],
  "Data": ["MongoDB", "Mongoose", "MySQL", "Pandas", "Matplotlib"],
  "Delivery & tools": ["Git", "GitHub", "CI/CD", "Vercel", "Render", "Postman"],
};

const TechStack = () => (
  <section id="techstack" className="section-pad scroll-mt-20 bg-[#151e1c]" aria-label="Technical skills">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="mb-9 max-w-2xl"><p className="section-kicker">Tools I use</p><h2 className="section-title">A practical full-stack toolkit</h2><p className="mt-4 leading-7 text-[#b8c5c2]">Technologies applied across shipped products, production websites, automation, and data reporting.</p></div>
      <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(techStack).map(([category, techs]) => <div key={category} className="border-t border-white/15 py-5 sm:px-5 sm:first:pl-0 sm:nth-[2]:border-l sm:nth-[2]:border-white/10 lg:border-l lg:first:border-l-0"><h3 className="text-base font-medium text-[#f3f1e9]">{category}</h3><ul className="mt-4 flex flex-wrap gap-2">{techs.map((tech) => <li key={tech} className="border border-white/10 px-2.5 py-1.5 font-mono text-xs text-[#b8c5c2]">{tech}</li>)}</ul></div>)}</div>
    </div>
  </section>
);

export default TechStack;
