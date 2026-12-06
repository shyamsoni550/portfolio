import Image from "next/image";

const Header = () => (
  <header id="home" className="relative border-b border-white/10 bg-[#101719] py-12 md:py-16">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
      <div>
        <p className="mb-5 font-mono text-sm text-[#b8c5c2]">Jamnagar, India · Open to remote work</p>
        <h1 className="max-w-[18ch] text-balance text-4xl font-medium leading-[1.06] tracking-[-0.04em] text-[#f3f1e9] sm:text-5xl lg:text-6xl">I build Python systems for ships and the web</h1>
        <p className="mt-5 max-w-[54ch] text-lg leading-7 text-[#b8c5c2]">I’m Vaya Shyam, a full-stack developer. I build maritime recording software on Linux and web applications with FastAPI and React.</p>
        <p className="mt-4 font-mono text-sm text-[#8f9d99]">Python · FastAPI · PostgreSQL · React</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center rounded-md bg-[#a9e5d2] px-5 font-medium text-[#11251f] transition-colors hover:bg-[#c3efdf]">View selected projects</a>
          <a href="/resume/vaya_shyam_resume.pdf" download className="inline-flex min-h-12 items-center rounded-md border border-white/20 px-5 font-medium text-[#f3f1e9] transition-colors hover:border-[#7bc8b4] hover:text-[#b9e2d5]">View résumé</a>
          <a href="https://github.com/shyamsoni550" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center px-2 font-medium text-[#c0cbc6] transition-colors hover:text-white">GitHub ↗</a>
        </div>
        
      </div>
      <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
        <div className="absolute -left-3 -top-3 z-10 h-7 w-7 border-l border-t border-[#7bc8b4]" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-[#202927]">
          <Image src="/images/profile.png" alt="Vaya Shyam" fill priority sizes="(max-width: 1024px) 80vw, 36vw" className="object-cover" />
        </div>
        <p className="mt-4 font-mono text-xs text-[#8f9d99]">SOFTWARE ENGINEER · JAMNAGAR</p>
      </div>
    </div>
  </header>
);

export default Header;
