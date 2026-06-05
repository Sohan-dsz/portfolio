"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { skillCategories } from "@/lib/data";

const highlights = [
  { value: 2, suffix: "+", label: "Years Building" },
  { value: 25, suffix: "+", label: "Technologies Learned" },
  { value: 6, suffix: "+", label: "Domains Explored" },
];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="My Technical Arsenal"
          description="Tools and technologies I use to design, train, and ship intelligent applications."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.category} delay={i * 0.06}>
              <div className="glass-card group h-full p-6 hover:border-neon-cyan/40">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-white`}
                  >
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{cat.category}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{skill.name}</span>
                        <span className="font-mono text-xs text-neon-cyan">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${cat.accent}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.label} className="text-center">
                <Counter
                  to={h.value}
                  suffix={h.suffix}
                  className="block text-4xl font-bold neon-text"
                />
                <p className="mt-1 text-sm text-muted-foreground">{h.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
