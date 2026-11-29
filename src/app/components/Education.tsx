const coursework = ["Data Structures & Algorithms", "Database Management Systems", "Operating Systems", "Object-Oriented Programming"];

const Education = () => (
  <section id="education" className="section-pad scroll-mt-20 bg-[#101719]">
    <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr]">
      <div><p className="section-kicker">Education</p><h2 className="section-title">Computer engineering foundation</h2><div className="mt-7 border-t border-white/15 pt-5"><p className="font-mono text-xs text-[#8f9d99]">2021 — 2025</p><h3 className="mt-3 text-xl font-medium text-[#f3f1e9]">Bachelor of Technology</h3><p className="mt-1 text-[#b9e2d5]">Computer Engineering</p><p className="mt-2 text-sm text-[#b8c5c2]">Aditya Silver Oak Institute of Technology, Ahmedabad</p><p className="mt-5 font-mono text-sm text-[#b8c5c2]">CGPA <span className="text-[#f3f1e9]">8.22</span></p></div></div>
      <div><h3 className="border-b border-white/15 pb-4 text-base font-medium text-[#f3f1e9]">Coursework</h3><ul className="divide-y divide-white/10">{coursework.map((item, index) => <li key={item} className="flex gap-4 py-4 text-sm text-[#b8c5c2]"><span className="font-mono text-xs text-[#7bc8b4]">0{index + 1}</span>{item}</li>)}</ul></div>
    </div>
  </section>
);

export default Education;
