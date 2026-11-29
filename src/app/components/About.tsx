const About = () => (
  <section id="about" className="section-pad scroll-mt-20 bg-[#101719]">
    <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
      <div><p className="section-kicker">About / How I work</p><h2 className="section-title">From a product question to a working release</h2></div>
      <div className="space-y-5 text-base leading-8 text-[#b8c5c2]">
        <p>I’m a Software Engineer with 1+ year of experience building Python backend services, REST APIs, and full-stack applications with FastAPI, React, Next.js, and PostgreSQL. My experience includes real-time data systems, multithreading, and socket communication.</p>
        <p>At Vishwas Integrated Marine Group, I built a Python/Tkinter application that brings together NMEA, VDR, VHF recording, and AIS tracking with multi-location data storage. I also resolved UI freezes and race conditions using queue-based multithreading. At Einfochips, I designed REST APIs and helped reduce response times by 20%.</p>
        <p>My projects include India Pincode Lookup, built with FastAPI and React, and Tide Tracker, a coastal dashboard using React, Supabase, and Open-Meteo data. I focus on practical, reliable features—from validated API responses and shareable searches to authenticated, user-specific saved locations.</p>
        <a href="#experience" className="inline-flex border-b border-[#7bc8b4]/50 pb-1 text-sm text-[#b9e2d5] hover:border-[#b9e2d5]">See experience and outcomes ↓</a>
      </div>
    </div>
  </section>
);

export default About;
