const About = () => (
  <section id="about" className="py-16 px-6">
    <div className="container mx-auto grid md:grid-cols-2 gap-8 items-start">
      <div><p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Background & direction</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">From application code to deployment.</h2>
      </div>
      <div className="space-y-4 text-muted-foreground text-lg">
        <p>I’m a computer science student based in Regensburg, Germany, focused on software development and DevOps/cloud internships.</p>
        <p>My selected projects cover React interfaces, Java and Python services, data persistence, and a Docker-based deployment architecture on AWS EC2. The case studies above link to code and documentation for a closer technical review.</p>
      </div>
    </div>
  </section>
);
export default About;
