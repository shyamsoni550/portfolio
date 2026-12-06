const roles = [
  {
    title: "Software Engineer",
    company: "Vishwas Integrated Marine Group",
    period: "Oct 2025 — Present",
    caseStudy: {
      system: "Python/Tkinter maritime recording tool integrating NMEA, VDR, VHF recording, AIS tracking, and multi-location storage.",
      approach: "Used queue-based multithreading to handle concurrent work.",
      result: "Resolved UI freezes and race conditions.",
    },
    points: [
      "Built Python/Tkinter tools adopted by three departments, reducing manual data entry by about 30%.",
      "Redesigned the Certifications and About Us pages in WordPress, reducing manual content update time by 50%.",
    ],
    tags: ["Python", "Tkinter", "WordPress", "Elementor"],
  },
  {
    title: "Project Trainee",
    company: "Einfochips Private Limited",
    period: "Jan 2025 — Jun 2025",
    points: [
      "Delivered four client web projects using PHP and WordPress within Agile sprints.",
      "Reduced front-end bug backlog by 40% with JavaScript-driven improvements across three client sites.",
      "Optimized REST APIs, reducing response time by 20%.",
      "Shipped sprint work on schedule through daily standups and structured code reviews.",
    ],
    tags: ["PHP", "WordPress", "JavaScript", "Agile", "Code review"],
  },
];

const Experience = () => (
  <section id="experience" className="section-pad scroll-mt-20 bg-[#151e1c]">
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <div className="mb-10"><p className="section-kicker">Experience / In production</p><h2 className="section-title">Software delivered at work</h2></div>
      <div className="space-y-10">{roles.map((role) => <article key={role.company} className="grid gap-5 border-t border-white/15 pt-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12"><div><p className="font-mono text-xs text-[#8f9d99]">{role.period}</p><h3 className="mt-2 text-xl font-medium text-[#f3f1e9]">{role.title}</h3><p className="mt-1 text-sm text-[#b9e2d5]">{role.company}</p></div><div>{"caseStudy" in role && role.caseStudy && <aside className="mb-6 border-l-2 border-[#7bc8b4] bg-[#101719]/70 p-4"><p className="font-mono text-xs text-[#7bc8b4]">Engineering note / Maritime recording</p><dl className="mt-3 space-y-3 text-sm leading-6"><div><dt className="font-medium text-[#f3f1e9]">System</dt><dd className="text-[#b8c5c2]">{role.caseStudy.system}</dd></div><div><dt className="font-medium text-[#f3f1e9]">Approach</dt><dd className="text-[#b8c5c2]">{role.caseStudy.approach}</dd></div><div><dt className="font-medium text-[#f3f1e9]">Outcome</dt><dd className="text-[#b8c5c2]">{role.caseStudy.result}</dd></div></dl></aside>}<ul className="space-y-3 text-sm leading-6 text-[#b8c5c2]">{role.points.map((point) => <li key={point} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#7bc8b4]" />{point}</li>)}</ul><ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-[#8f9d99]">{role.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div></article>)}</div>
    </div>
  </section>
);

export default Experience;
