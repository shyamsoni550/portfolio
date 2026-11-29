import Image from "next/image";

const Header = () => (
  <header id="home" className="relative flex min-h-[calc(100svh-68px)] items-center border-b border-white/10 bg-[#101719] pt-24 pb-14">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
      <div>
        <p className="mb-6 flex items-center gap-2 font-mono text-sm text-[#b8c5c2]"><span className="h-2 w-2 rounded-full bg-[#7bc8b4]" /> Ahmedabad, India <span className="text-white/30">/</span> Open to software roles</p>
        <h1 className="max-w-3xl text-5xl font-medium leading-[1.02] tracking-[-0.045em] text-[#f3f1e9] sm:text-6xl lg:text-7xl">I build software people can put to work</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#b8c5c2]">I’m Vaya Shyam, a full-stack developer building SaaS products, APIs, and Python tools. I take projects from product decisions through implementation and deployment.</p>
        <p className="mt-5 font-mono text-sm text-[#8f9d99]">React · Next.js · TypeScript · Node.js · Python · Flask</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center rounded-md bg-[#b9e2d5] px-5 font-medium text-[#15221f] transition-colors hover:bg-[#d1eee4]">Explore projects</a>
          <a href="/resume/vaya_shyam_resume.pdf" download className="inline-flex min-h-12 items-center rounded-md border border-white/20 px-5 font-medium text-[#f3f1e9] transition-colors hover:border-[#7bc8b4] hover:text-[#b9e2d5]">Download Resume</a>
          <a href="https://github.com/shyamsoni550" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center px-2 font-medium text-[#c0cbc6] transition-colors hover:text-white">GitHub ↗</a>
        </div>
        <dl className="mt-12 grid max-w-xl grid-cols-3 border-y border-white/10 py-5">
          <div><dd className="font-mono text-2xl text-[#f3f1e9]">30%</dd><dt className="mt-1 text-xs leading-5 text-[#8f9d99]">less manual entry</dt></div>
          <div><dd className="font-mono text-2xl text-[#f3f1e9]">2 days</dd><dt className="mt-1 text-xs leading-5 text-[#8f9d99]">faster review cycles</dt></div>
          <div><dd className="font-mono text-2xl text-[#f3f1e9]">3 teams</dd><dt className="mt-1 text-xs leading-5 text-[#8f9d99]">using Python tools</dt></div>
        </dl>
      </div>
      <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
        <div className="absolute -left-3 -top-3 z-10 h-7 w-7 border-l border-t border-[#7bc8b4]" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-[#202927]">
          <Image src="/images/profile.png" alt="Vaya Shyam" fill priority sizes="(max-width: 1024px) 80vw, 36vw" className="object-cover" />
        </div>
        <p className="mt-4 flex items-center justify-between font-mono text-xs text-[#8f9d99]"><span>FULL-STACK ENGINEER</span><span>01 / 01</span></p>
      </div>
    </div>
  </header>
);

export default Header;
