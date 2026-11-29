const About = () => (
  <section id="about" className="section-pad scroll-mt-20 bg-[#101719]">
    <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
      <div><p className="section-kicker">About / How I work</p><h2 className="section-title">From a product question to a working release</h2></div>
      <div className="space-y-5 text-base leading-8 text-[#b8c5c2]">
        <p>I’m a full-stack developer with experience across SaaS product work, production web delivery, REST APIs, and Python automation. I’m interested in the complete path from a user problem to a reliable feature in use.</p>
        <p>Building CommentPulse gave me hands-on ownership of a product end to end: interface, data flow, reporting, deployment, and AI features grounded in real comment data. At work, I’ve built tools and dashboards that made repeated tasks and review cycles shorter.</p>
        <p>My toolkit spans React and Next.js, Flask and Node, MongoDB and MySQL, plus WordPress and Python desktop tools. I bring that range to teams that value clear decisions, useful software, and measurable results.</p>
        <a href="#experience" className="inline-flex border-b border-[#7bc8b4]/50 pb-1 text-sm text-[#b9e2d5] hover:border-[#b9e2d5]">See experience and outcomes ↓</a>
      </div>
    </div>
  </section>
);

export default About;
