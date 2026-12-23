import { Button } from "@/components/ui/button";
import { ChevronDown, Download, Github, Linkedin } from "lucide-react";
import cvUrl from "@/Bakwowi_Bryan_Cv.pdf";
import profileUrl from "@/Profpic.jpeg";

const Hero = () => {
  return (
      <section id="home" className="min-h-screen pt-28 pb-20 flex items-center justify-center relative hero-gradient">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">

            {/* Image: on top for mobile, on the right for desktop */}
            <div className="flex justify-center md:justify-end md:order-2">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl" />
                <img
                    src={profileUrl}
                    alt="Portrait of Bakwowi Bryan"
                    className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-primary/40 shadow-2xl"
                />
              </div>
            </div>

            {/* Text */}
            <div className="text-center md:text-left md:order-1">
              <p className="text-sm font-semibold tracking-widest uppercase text-accent mb-4">Internship portfolio · Regensburg, Germany</p>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-gradient-primary">
                Bakwowi Bryan
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                Software development · DevOps & cloud
              </p>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0">
                Computer science student seeking an internship in software development or DevOps/cloud.
                Explore my web applications, backend services, and containerized deployment work.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-12">
                <Button asChild variant="default" size="lg" className="glow-primary">
                    <a href="#projects"><ChevronDown className="mr-2 h-5 w-5" />
                    Explore projects</a>
                  </Button>
                <Button asChild variant="outline" size="lg" className="transition-bounce hover:scale-105">
                    <a href={cvUrl} download="Bakwowi-Bryan-CV.pdf"><Download className="mr-2 h-5 w-5" />
                    Download CV</a>
                  </Button>
              </div>

              <div className="flex justify-center md:justify-start space-x-6">
                <a
                    aria-label="Bakwowi Bryan on GitHub"
                    href="https://github.com/B6800"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a
                    aria-label="Bakwowi Bryan on LinkedIn"
                    href="https://www.linkedin.com/in/bakwowi-bryan-77284b2b7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-smooth hover:scale-110 transform"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </section>
  );
};

export default Hero;