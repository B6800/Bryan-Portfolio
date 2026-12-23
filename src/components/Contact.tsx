import { Button } from "@/components/ui/button";

import { Mail, Github, Linkedin, Download, ArrowUpRight } from "lucide-react";

import cvUrl from "@/Bakwowi_Bryan_Cv.pdf";

const Contact = () => (

  <section id="contact" className="py-20 px-6 bg-muted/20">

    <div className="container mx-auto grid lg:grid-cols-2 gap-10">

      <div>

        <p className="text-accent text-sm uppercase tracking-widest font-semibold mb-4">For recruiters & engineering teams</p>

        <h2 className="text-3xl md:text-5xl font-bold mb-6">Let’s discuss your internship.</h2>

        <p className="text-lg text-muted-foreground max-w-xl">I’m interested in software development and DevOps/cloud roles where I can contribute to applications and their delivery. This is a mandatory internship as part of my studies. Based in Regensburg, Germany; willing to relocate, with a flexible start date.</p>

      </div>

      <div className="card-gradient border border-border rounded-xl p-6 sm:p-8">

        <p className="text-sm text-muted-foreground mb-5">Working languages: English C2 (fluent), German B1 (professional working proficiency), French C2 (fluent), as listed in my CV.</p>
        <h3 className="text-xl font-semibold mb-3">Start a conversation</h3>

        <p className="text-muted-foreground mb-6">Share the role, team, location, and expected start date or duration so we can discuss a fit.</p>

        <a className="flex items-center gap-3 text-accent underline underline-offset-4 break-all mb-2" href="mailto:bryanbakwowi@gmail.com?subject=Software%20development%20%2F%20DevOps%20internship"><Mail className="h-5 w-5 shrink-0" />bryanbakwowi@gmail.com<ArrowUpRight className="h-4 w-4 shrink-0" /></a>

        <p className="text-sm text-muted-foreground mb-6">Opens your email app.</p>

        <div className="flex flex-wrap gap-3">

          <Button asChild variant="outline"><a href={cvUrl} download="Bakwowi-Bryan-CV.pdf"><Download />Download CV</a></Button>

          <Button asChild variant="outline"><a href="https://github.com/B6800" target="_blank" rel="noopener noreferrer"><Github />GitHub</a></Button>

          <Button asChild variant="outline"><a href="https://www.linkedin.com/in/bakwowi-bryan-77284b2b7" target="_blank" rel="noopener noreferrer"><Linkedin />LinkedIn</a></Button>

        </div>

      </div>

    </div>

  </section>

);

export default Contact;

