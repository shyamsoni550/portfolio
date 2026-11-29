"use client";

import Image from "next/image";
import { useState } from "react";

const links = [
  ["about", "About"],
  ["techstack", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["certifications", "certifications"],
  ["contact", "Contact"],
] as const;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#101719]/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-3 text-sm font-medium text-[#f3f1e9]">
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-white/15"><Image src="/images/profile.png" alt="" fill sizes="32px" className="object-cover" /></span>
          Vaya Shyam
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className="text-sm text-[#b8c5c2] transition-colors hover:text-[#b9e2d5]">{label}</a>)}
          
        </div>
        <button type="button" aria-expanded={isMenuOpen} aria-controls="mobile-navigation" aria-label={isMenuOpen ? "Close menu" : "Open menu"} onClick={() => setIsMenuOpen(!isMenuOpen)} className="rounded-md border border-white/15 px-3 py-2 text-sm text-[#f3f1e9] lg:hidden">{isMenuOpen ? "Close" : "Menu"}</button>
      </div>
      {isMenuOpen && <div id="mobile-navigation" className="border-t border-white/10 px-5 py-3 sm:px-8 lg:hidden"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-1">{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setIsMenuOpen(false)} className="rounded px-3 py-3 text-sm text-[#b8c5c2] hover:bg-white/5 hover:text-[#b9e2d5]">{label}</a>)}<a href="/resume/vaya_shyam_resume.pdf" download onClick={() => setIsMenuOpen(false)} className="px-3 py-3 text-sm text-[#b9e2d5]">Download Resume </a></div></div>}
    </nav>
  );
};

export default Navbar;
