const certifications = [
  { title: "JavaScript ES6+", issuer: "Udemy", date: "Apr 2025", link: "https://www.linkedin.com/in/vaya-shyam/details/certifications/1737609603084/single-media-viewer/?profileId=ACoAADmHAiMBFvD1QAJlxpQlIPiN6_m24S-pVL4" },
  { title: "Generative AI Fundamentals", issuer: "Oracle", date: "Jul 2024", link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=AE55051DB9C4BF7E47283FA868379D5578EFEA9A6DE814429C84330E7B96E091" },
];

const Certifications = () => (
  <section id="certifications" className="section-pad scroll-mt-20 bg-[#151e1c]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8"><div className="mb-8"><p className="section-kicker">Credentials</p><h2 className="section-title">Continued learning</h2></div><div className="grid gap-6 sm:grid-cols-2">{certifications.map((cert) => <article key={cert.title} className="flex items-center justify-between gap-4 border-t border-white/15 py-5"><div><p className="font-mono text-xs text-[#8f9d99]">{cert.issuer} · {cert.date}</p><h3 className="mt-2 text-lg font-medium text-[#f3f1e9]">{cert.title}</h3></div><a href={cert.link} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm text-[#b9e2d5] hover:text-white">Verify ↗</a></article>)}</div></div>
  </section>
);

export default Certifications;
