"use client";

import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { skillGroups } from "@/data/portfolio";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
  return (
    <MotionSection id="skills" className="bg-muted/25">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack for scalable backend and AI systems."
          description="Tools are grouped by how they show up in production work: APIs, infrastructure, observability, data, deployment, and model-serving workflows."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: groupIndex * 0.05 }}
              >
                <Card className="h-full transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
                  <CardContent className="p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-bold">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.92 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.25, delay: index * 0.025 }}
                          whileHover={{ y: -3 }}
                        >
                          <Badge variant="outline" className="bg-background/70">
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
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
