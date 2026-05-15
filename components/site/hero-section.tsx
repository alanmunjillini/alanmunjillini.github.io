"use client";

import { ArrowDown, Download, Github, Linkedin, Mail, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { architectureSignals, introPhrases, socials, stats } from "@/data/portfolio";
import { getBasePath } from "@/lib/utils";
import { TypingEffect } from "./typing-effect";

export function HeroSection() {
  const basePath = getBasePath();

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 md:pt-36">
      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge className="mb-5 border-primary/20 bg-primary/10 px-3 py-1.5 text-primary">
              <Rocket className="mr-2 size-3.5" aria-hidden="true" />
              UIUC CS · Incoming SWE at IXL Learning
            </Badge>
            <h1 className="text-balance text-5xl font-black tracking-normal sm:text-6xl lg:text-7xl">
              Alan Mu builds <span className="gradient-text animate-shimmer">backend systems</span> with product-grade
              polish.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              UIUC Computer Science student focused on Backend, Distributed Systems, and AI Infrastructure. Currently{" "}
              <TypingEffect phrases={introPhrases} />.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`${basePath}${socials.resume}`} download>
                  Resume <Download aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={socials.github} target="_blank" rel="noreferrer">
                  GitHub <Github aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={socials.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <Linkedin aria-hidden="true" />
                </a>
              </Button>
            </div>
            <a
              href={socials.email}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              {socials.emailLabel}
            </a>
          </motion.div>

          <motion.div
            className="relative mx-auto aspect-square w-full max-w-[520px]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/20 via-sky-400/20 to-violet-400/20 blur-3xl" />
            <div className="relative flex size-full items-center justify-center rounded-[2rem] border border-border/80 bg-background/55 p-5 shadow-2xl shadow-black/10 backdrop-blur-2xl">
              <div className="grid size-full grid-rows-[auto_1fr_auto] rounded-[1.4rem] border border-border/80 bg-card/70 p-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <Image
                      width={96}
                      height={96}
                      alt="Alan Mu"
                      src="/head_photo.jpg"
                      className="size-14 rounded-lg border border-border object-cover shadow-sm"
                    />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">system profile</p>
                      <p className="mt-1 text-lg font-bold">Alan.Mu.Engineer</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-400" />
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    <span className="size-2.5 rounded-full bg-emerald-400" />
                  </div>
                </div>
                <div className="grid content-center gap-4 py-8">
                  {architectureSignals.map((signal, index) => {
                    const Icon = signal.icon;
                    return (
                      <motion.div
                        key={signal.label}
                        className="flex items-center gap-4 rounded-lg border border-border/80 bg-background/65 p-4 shadow-sm"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <span className="grid size-11 place-items-center rounded-md bg-primary/12 text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="font-semibold">{signal.label}</span>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-border pt-4 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-md bg-muted/60 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</p>
                      <p className="mt-1 text-sm font-bold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
