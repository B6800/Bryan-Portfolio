import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import { ExternalLink, Github } from "lucide-react";

import ecommerceImg from "@/assets/project-ecommerce.jpg";

import microbloggingImg from "@/assets/Microblogging.png";

import bankingImg from "@/assets/project-banking-dashboard.png";

import revenueLensImg from "@/assets/project-revenue-lens.png";

// Solo ownership and CV contributions confirmed by the author. Architecture describes implementation, not inferred motivations.

const projects = [

  {

    id: "microblogging", title: "Microblogging Platform", area: "DevOps & cloud", image: microbloggingImg,
    contribution: "I designed the REST application for posts, comments, likes, and profiles across React, Spring Boot, and MariaDB. I set up Maven verification, Docker image publication, Nginx reverse proxying, and HTTPS for the EC2 deployment.",


    problem: "Deliver a web application with a repeatable path from source code to a cloud deployment.",

    scope: "React frontend, Spring Boot backend, MariaDB, and a documented container deployment on AWS EC2.",

    decision: "Nginx serves the frontend and routes /api to the backend through one public entry point. GitHub Actions builds and verifies the backend, builds the frontend, and publishes Docker images. EC2 deployment is documented separately.",

    evidence: "Five backend test classes are present. The workflow defines Maven verification and Docker image publication. Live deployment is paused; successful runs and uptime remain unverified.",

    technologies: ["Java", "Spring Boot", "React", "Docker", "GitHub Actions", "AWS EC2", "Nginx", "MariaDB"],

    githubUrl: "https://github.com/B6800/Blogging", liveUrl: null, status: "Deployment paused",

    evidenceUrl: "https://github.com/B6800/Blogging#readme", evidenceLabel: "Architecture & deployment"

  },

  {

    id: "ecommerce", title: "E-Commerce Platform", area: "Full-stack development", image: ecommerceImg,
    contribution: "I developed the responsive React/TypeScript storefront, reusable components, authentication, and product and inventory data integration with Supabase. I used modular interface design, ESLint, and Git to maintain the application.",


    problem: "Let shoppers find products, maintain a cart, and share product reviews through one responsive interface.",

    scope: "Catalogue search and filters, Supabase authentication, user-specific carts, and review management.",

    decision: "React and TypeScript structure the client; Supabase supplies PostgreSQL and authentication. Feature hooks and contexts separate data access from shared client state.",

    evidence: "Source and demo are available for reviewing the browsing and account flows. Checkout, payment processing, and admin workflows are future work.",

    technologies: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],

    githubUrl: "https://github.com/B6800/E-Commerce", liveUrl: "https://e-com.bakwowi.dev/", status: "Demo available",

    evidenceUrl: "https://github.com/B6800/E-Commerce#readme", evidenceLabel: "Features & current scope"

  },

  {

    id: "revenue-lens", title: "Revenue Lens", area: "Python backend & analytics", image: revenueLensImg,
    contribution: "I built the FastAPI service and browser dashboard, implemented transaction validation and revenue, product, and customer metrics, and added the Isolation Forest review queue, REST documentation, Docker support, and four automated tests.",


    problem: "Turn transaction records into revenue, product, and customer metrics that can be inspected through an API and dashboard.",

    scope: "Data validation, analytics services, FastAPI endpoints, a Streamlit dashboard, and an anomaly review queue using synthetic demo data.",

    decision: "A shared analytics service supports both API and dashboard views. Isolation Forest flags unusual records for human review; it does not establish fraud.",

    evidence: "Four test functions cover analytics output, anomaly fields, health, and overview responses. Docker setup and synthetic demo data are included; test pass status has not been independently checked. No customer impact or model accuracy result is claimed.",

    technologies: ["Python", "FastAPI", "pandas", "scikit-learn", "Streamlit", "Docker"],

    githubUrl: "https://github.com/B6800/revenue-lens", liveUrl: "https://revenue-h2y5-phi.vercel.app/", status: "Demo available",

    evidenceUrl: "https://github.com/B6800/revenue-lens#readme", evidenceLabel: "API, tests & demo data"

  },

  {

    id: "banking", title: "Banking System", area: "Programming fundamentals", image: bankingImg,
    contribution: "I implemented account creation, deposits, withdrawals, transfers, editing, deletion, search, and balance sorting, with persistent storage using C file operations and structured data handling.",


    problem: "Practice account operations and retain account records between runs in a command-line application.",

    scope: "C application for account creation, deposits, withdrawals, transfers, and balance sorting.",

    decision: "Account structs and binary file I/O keep the exercise self-contained without a database. This is a learning project using floating-point balances, not a production banking service.",

    evidence: "Source includes save/load functions for account persistence. No production use or financial correctness validation is claimed.",

    technologies: ["C", "Structs", "File I/O", "Algorithms"],

    githubUrl: "https://github.com/B6800/Banking-System", liveUrl: null, status: "Command-line project",

    evidenceUrl: "https://github.com/B6800/Banking-System", evidenceLabel: "Inspect implementation"

  }

];

const Projects = () => (

  <section id="projects" className="py-20 px-6 bg-muted/20">

    <div className="container mx-auto">

      <div className="max-w-3xl mb-12">

        <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Selected engineering work</p>

        <h2 className="text-3xl md:text-5xl font-bold mb-5">Problems, implementation, evidence.</h2>

        <p className="text-lg text-muted-foreground">Four solo projects spanning application development and cloud delivery. Each case study separates my contribution, the implementation, and linked technical evidence.</p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {projects.map((project) => (

          <Card id={project.id} key={project.id} className="card-gradient border-border flex flex-col min-w-0 overflow-hidden">

            <img src={project.image} alt={project.id === "banking" ? "" : `${project.title} project preview`} loading="lazy" width="800" height="450" className="w-full aspect-video object-cover object-top" />

            <CardHeader>
              {project.id === "banking" && <p className="text-xs text-muted-foreground">Illustrative image · application runs in the terminal</p>}

              <div className="flex flex-wrap gap-2 justify-between items-center mb-3"><span className="text-sm text-accent">{project.area}</span><Badge variant="secondary">{project.status}</Badge></div>

              <CardTitle className="text-2xl">{project.title}</CardTitle>
              <p className="text-sm font-medium text-accent pt-2">Solo project</p>

            </CardHeader>

            <CardContent className="flex flex-col flex-1 gap-5">

              <dl className="space-y-4 text-sm leading-relaxed">

                {[["Problem", project.problem], ["My contribution", project.contribution], ["Documented implementation", project.scope], ["Architecture & tools", project.decision], ["Results & limits", project.evidence]].map(([label, value]) => (

                  <div key={label}><dt className="font-semibold mb-1">{label}</dt><dd className="text-muted-foreground">{value}</dd></div>

                ))}

              </dl>

              <a href={project.evidenceUrl} target="_blank" rel="noopener noreferrer" className="text-accent text-sm underline underline-offset-4">{project.evidenceLabel}<span className="sr-only"> for {project.title} (opens in a new tab)</span></a>

              <div className="flex flex-wrap gap-2">{project.technologies.map(tech => <Badge key={tech} variant="outline">{tech}</Badge>)}</div>

              <div className="flex flex-wrap gap-3 mt-auto pt-2">

                <Button asChild variant="outline" size="sm"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github />Source code<span className="sr-only"> for {project.title}</span></a></Button>

                {project.liveUrl && <Button asChild size="sm"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />Open demo<span className="sr-only"> for {project.title}</span></a></Button>}

              </div>

            </CardContent>

          </Card>

        ))}

      </div>

    </div>

  </section>

);

export default Projects;
