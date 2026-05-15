"use client";

import { motion } from "framer-motion";
import { Cloud, Network, Server, Sparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const pillars = [
  {
    title: "Distributed systems",
    description: "I like services that keep their promises under load: queues, caches, locks, telemetry, and clean failure modes.",
    icon: Network
  },
  {
    title: "AI infrastructure",
    description: "LLMs are most useful when wrapped in reliable APIs, scalable inference backends, metrics, and thoughtful product surfaces.",
    icon: Sparkles
  },
  {
    title: "Cloud execution",
    description: "Kubernetes, Docker, AWS, Azure, and GCP are the toolbox; operational clarity is the point.",
    icon: Cloud
  },
  {
    title: "Backend craft",
    description: "FastAPI, Redis, Kafka, .NET, and database design are where I turn messy requirements into dependable systems.",
    icon: Server
  }
];

export function AboutSection() {
  return (
    <MotionSection id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="A backend-focused engineer with a geospatial and systems lens."
          description="I study Computer Science at UIUC with a GGIS background, which gives me a useful instinct for data, infrastructure, and real-world constraints."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
                  <CardContent className="p-6">
                    <div className="mb-5 grid size-12 place-items-center rounded-md bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold">{pillar.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{pillar.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
