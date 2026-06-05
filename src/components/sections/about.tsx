"use client";

import { motion } from "framer-motion";
import { Target, Compass, Heart, GraduationCap, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { about } from "@/lib/data";

const cards = [
  {
    icon: Compass,
    title: "Professional Summary",
    body: about.summary,
    accent: "text-neon-cyan",
  },
  {
    icon: Target,
    title: "Career Objective",
    body: about.objective,
    accent: "text-neon-purple",
  },
];

const journey = [
  {
    year: "2022",
    title: "Started B.E. — CS & Business Systems",
    org: "St Joseph Engineering College",
    icon: GraduationCap,
  },
  {
    year: "2023",
    title: "Joined Team SJEC Racing",
    org: "Technical Team Member",
    icon: Briefcase,
  },
  {
    year: "2025",
    title: "Salesforce Intern & Team Captain",
    org: "CRM automation + leadership",
    icon: Briefcase,
  },
  {
    year: "2026",
    title: "AIML & Full Stack Intern",
    org: "Geojit Technologies",
    icon: Briefcase,
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering meets curiosity"
          description="A blend of technical depth and business thinking, focused on shipping real-world impact."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="glass-card group h-full p-7 hover:border-neon-cyan/40 hover:shadow-xl hover:shadow-neon-purple/10">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                    <c.icon className={`h-5 w-5 ${c.accent}`} />
                  </span>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass-card mt-6 p-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <Heart className="h-5 w-5 text-neon-pink" />
              </span>
              <h3 className="text-lg font-semibold">Technical Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {about.interests.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-neon-purple/50 hover:text-foreground"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <Reveal>
            <h3 className="mb-8 text-center text-xl font-semibold">
              My <span className="neon-text">Journey</span>
            </h3>
          </Reveal>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-neon-blue via-neon-purple to-transparent md:left-1/2" />
            {journey.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <div
                  className={`relative mb-8 flex items-center gap-6 md:w-1/2 ${
                    i % 2 === 0 ? "md:ml-auto md:flex-row" : "md:mr-auto md:flex-row-reverse md:text-right"
                  }`}
                >
                  <span className="absolute left-4 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-0 md:-translate-x-1/2">
                    <span className="h-3 w-3 rounded-full bg-neon-cyan shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]" />
                  </span>
                  <div className="glass-card ml-10 flex-1 p-4 md:ml-0">
                    <div className="flex items-center gap-2">
                      <item.icon className="h-4 w-4 text-neon-purple" />
                      <span className="text-xs font-semibold text-neon-cyan">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.org}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
