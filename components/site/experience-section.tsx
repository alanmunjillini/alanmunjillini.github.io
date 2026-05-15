"use client";

import { BriefcaseBusiness, MapPin } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { experiences } from "@/data/portfolio";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <MotionSection id="experience" className="bg-muted/25">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Production systems, secure services, and AI-powered workflows."
          description="A timeline of internships, incoming work, and research-style builds across cloud, backend, and analytics."
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-primary via-border to-transparent md:left-1/2" />
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                className="relative grid gap-4 md:grid-cols-2"
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className={index % 2 === 0 ? "md:pr-10" : "md:col-start-2 md:pl-10"}>
                  <span className="absolute left-2 top-7 z-10 grid size-5 place-items-center rounded-full border border-primary bg-background md:left-1/2 md:-ml-2.5">
                    <span className="size-2 rounded-full bg-primary" />
                  </span>
                  <Card className="ml-10 overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow md:ml-0">
                    <CardContent className="p-6">
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold">{experience.company}</h3>
                          <p className="mt-1 font-semibold text-primary">{experience.role}</p>
                        </div>
                        <Badge variant="outline">{experience.date}</Badge>
                      </div>
                      <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-4" aria-hidden="true" />
                          {experience.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BriefcaseBusiness className="size-4" aria-hidden="true" />
                          {experience.focus}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {experience.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
