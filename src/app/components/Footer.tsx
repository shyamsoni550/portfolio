const Footer = () => (
  <footer className="border-t border-white/10 bg-[#101719]">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 text-sm text-[#8f9d99] sm:flex-row sm:items-center sm:justify-between sm:px-8"><p>Vaya Shyam <span className="px-1 text-white/25">/</span> Full-stack developer</p><div className="flex gap-5"><a href="https://github.com/shyamsoni550" target="_blank" rel="noopener noreferrer" className="hover:text-[#b9e2d5]">GitHub ↗</a><a href="https://www.linkedin.com/in/vaya-shyam/" target="_blank" rel="noopener noreferrer" className="hover:text-[#b9e2d5]">LinkedIn ↗</a><a href="mailto:vayashyam550@gmail.com" className="hover:text-[#b9e2d5]">Email ↗</a><a href="#home" className="hover:text-[#b9e2d5]">Back to top ↑</a></div><span>© {new Date().getFullYear()}</span></div>
  </footer>
);

export default Footer;
