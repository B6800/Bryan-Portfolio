import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Code2, Cloud, Database, Terminal } from "lucide-react";

const skills = [

  { title: "Web applications", icon: Code2, tools: "React · TypeScript · Tailwind CSS", evidence: "Catalogue filtering, account flows, carts, and reviews in the E-Commerce project.", href: "#ecommerce", project: "E-Commerce Platform" },

  { title: "Backend & data", icon: Database, tools: "Java · Spring Boot · MariaDB · Python · FastAPI", evidence: "Application backend in Microblogging; typed analytics endpoints and a shared data service in Revenue Lens.", href: "#revenue-lens", project: "Revenue Lens" },

  { title: "Delivery & cloud", icon: Cloud, tools: "Docker · GitHub Actions · AWS EC2 · Nginx", evidence: "Microblogging documents container builds, a build/test/image-publication pipeline, and reverse proxy routing on EC2.", href: "#microblogging", project: "Microblogging Platform" },

  { title: "Programming foundations", icon: Terminal, tools: "C · Structs · File I/O", evidence: "Account operations, balance sorting, and binary file persistence in a command-line learning project.", href: "#banking", project: "Banking System" },

];

const credentials = [
  { title: "Developing AI Systems with the OpenAI API", issuer: "DataCamp", date: "7 June 2026", kind: "Course completion", file: "Developing AI Systems with OpenAI API.pdf" },
  { title: "Prompt Engineering with the OpenAI API", issuer: "DataCamp", date: "31 May 2026", kind: "Course completion", file: "Prompt Engineering with open API.pdf" },
  { title: "AI Engineer for Developers Associate", issuer: "DataCamp", date: "3 July 2026", kind: "Certification", file: "AIEDA0019310525785.pdf" },
  { title: "Getting Started with DevOps on AWS", issuer: "AWS", date: "14 February 2025", kind: "Course completion", file: "AWS Course Completion Certificate.pdf" },
  { title: "Advanced Testing Practices Using AWS DevOps Tools", issuer: "AWS", date: "16 February 2025", kind: "Course completion", file: "Advanced DEVops tools.pdf" },
  { title: "Understanding Microsoft Azure", issuer: "DataCamp", date: "11 May 2026", kind: "Course completion", file: "Azure Basics.pdf" },
  { title: "Exploratory Data Analysis in Python", issuer: "DataCamp", date: "9 June 2026", kind: "Course completion", file: "Data Analytics in Python.pdf" },
  { title: "Understanding Artificial Intelligence", issuer: "DataCamp", date: "15 May 2026", kind: "Course completion", file: "Understanding AI.pdf" },
];
const Skills = () => (

  <section id="skills" className="py-20 px-6">

    <div className="container mx-auto">

      <h2 className="text-3xl md:text-5xl font-bold mb-5">Skills backed by project work.</h2>

      <p className="text-lg text-muted-foreground max-w-3xl mb-10">Each area links to an implementation you can inspect. The project descriptions distinguish documented capabilities from measured outcomes.</p>

      <div className="grid md:grid-cols-2 gap-6">

        {skills.map(({ title, icon: Icon, tools, evidence, href, project }) => (

          <Card key={title} className="card-gradient border-border">

            <CardHeader><CardTitle className="flex items-center gap-3"><Icon className="text-accent h-5 w-5 shrink-0" />{title}</CardTitle></CardHeader>

            <CardContent><p className="font-medium mb-3">{tools}</p><p className="text-muted-foreground mb-4">{evidence}</p><a className="text-accent underline underline-offset-4" href={href}>Explore {project}</a></CardContent>

          </Card>

        ))}

      </div>

      <div className="mt-14 border-t border-border pt-10">
        <h3 className="text-2xl font-bold mb-3">Certifications & completed courses</h3>
        <p className="text-muted-foreground mb-6">Titles and dates match the linked certificates. AWS entries are course completions; I have not taken the AWS Cloud Practitioner certification exam.</p>
        <ul className="grid md:grid-cols-2 gap-4">
          {credentials.map(item => <li key={item.title} className="rounded-lg border border-border p-5">
            <p className="text-xs uppercase tracking-wider text-accent mb-2">{item.kind}</p>
            <a className="font-medium underline underline-offset-4" href={`https://github.com/B6800/B6800/blob/main/${encodeURIComponent(item.file)}`} target="_blank" rel="noopener noreferrer">{item.title}<span className="sr-only"> certificate (opens in a new tab)</span></a>
            <p className="text-sm text-muted-foreground mt-2">{item.issuer} · {item.date}</p>
          </li>)}
        </ul>
      </div>
    </div>

  </section>

);

export default Skills;

