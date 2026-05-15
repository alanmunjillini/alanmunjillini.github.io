"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Filter } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const filters = ["All", "AI Infrastructure", "Distributed Systems", "Cloud", "Full Stack"] as const;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.category === activeFilter),
    [activeFilter]
  );

  return (
    <MotionSection id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Infrastructure-heavy builds with polished product surfaces."
          description="Each project emphasizes the work behind the interface: streaming, caching, autoscaling, authentication, observability, and deployment."
        />
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-2 hidden items-center gap-2 text-sm font-semibold text-muted-foreground sm:inline-flex">
            <Filter className="size-4" aria-hidden="true" />
            Filter
          </span>
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className="min-w-20"
            >
              {filter}
            </Button>
          ))}
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <Card className="group relative h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-glow">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-sky-400 to-violet-400 opacity-80" />
                    <CardContent className="p-6">
                      <div className="mb-5 flex items-start justify-between gap-4">
                        <div className="grid size-13 place-items-center rounded-lg bg-primary/10 text-primary transition group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="size-7" aria-hidden="true" />
                        </div>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                      <p className="mt-3 leading-7 text-muted-foreground">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="bg-secondary/70">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-6 grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className={cn("size-1.5 rounded-full bg-primary shadow-glow")} />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        System notes <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </MotionSection>
  );
}
