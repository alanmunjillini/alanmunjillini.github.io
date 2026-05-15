"use client";

import { Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { socials } from "@/data/portfolio";
import { getBasePath } from "@/lib/utils";
import { MotionSection } from "./motion-section";

const contactLinks = [
  { label: "GitHub", href: socials.github, icon: Github, external: true },
  { label: "LinkedIn", href: socials.linkedin, icon: Linkedin, external: true },
  { label: "Email", href: socials.email, icon: Mail, external: false }
];

export function ContactSection() {
  const basePath = getBasePath();

  return (
    <MotionSection id="contact">
      <div className="container">
        <Card className="relative overflow-hidden border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-sky-400/8 to-violet-400/10" />
          <CardContent className="relative grid gap-8 p-7 md:grid-cols-[1.2fr_0.8fr] md:p-10">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary">Contact</p>
              <h2 className="mt-3 text-balance text-3xl font-black tracking-normal md:text-5xl">
                Let&apos;s build systems that feel calm under pressure.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                I&apos;m interested in backend engineering, distributed systems, AI infrastructure, and cloud platform work.
                Reach out for roles, collaborations, or thoughtful systems conversations.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={socials.email}>
                    <Mail aria-hidden="true" />
                    Email
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={`${basePath}${socials.resume}`} download>
                    <Download aria-hidden="true" />
                    Resume
                  </a>
                </Button>
              </div>
            </div>
            <div className="grid content-center gap-3">
              {contactLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="group flex items-center justify-between rounded-lg border border-border bg-background/70 p-4 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                  >
                    <span className="flex items-center gap-3 font-semibold">
                      <span className="grid size-10 place-items-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      {link.label}
                    </span>
                    <span className="text-muted-foreground transition group-hover:text-primary">Open</span>
                  </motion.a>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionSection>
  );
}
