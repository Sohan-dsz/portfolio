"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { projects, type Project, type ProjectCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "AI/ML",
  "Data Science",
  "Salesforce",
  "Web Development",
];

function TiltCard({ project }: { project: Project }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 15,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="glass-card group relative h-full overflow-hidden hover:border-neon-cyan/40"
    >
      <div
        className={cn(
          "relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br text-6xl",
          project.gradient
        )}
      >
        <span className="transition-transform duration-500 group-hover:scale-125">
          {project.emoji}
        </span>
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {project.category}
        </span>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.15),transparent)]" />
      </div>

      <div className="p-6" style={{ transform: "translateZ(40px)" }}>
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.achievements.map((a) => (
            <li key={a} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neon-cyan" />
              {a}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-neon-cyan"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 py-2 text-xs font-medium transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan"
            >
              <Github className="h-3.5 w-3.5" /> Code
            </a>
          )}
          <a
            href={project.demo ?? "#"}
            target={project.demo ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-disabled={!project.demo}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-all",
              project.demo
                ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:scale-[1.03]"
                : "cursor-not-allowed border border-white/10 bg-white/5 text-muted-foreground"
            )}
            onClick={(e) => !project.demo && e.preventDefault()}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {project.demo ? "Live Demo" : "Demo Soon"}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've Built"
          description="A selection of AI/ML, data science, Salesforce, and engineering projects."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  active === f
                    ? "border-transparent bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-purple/25"
                    : "border-white/10 bg-white/5 text-muted-foreground hover:border-neon-cyan/40 hover:text-foreground"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                style={{ perspective: 1000 }}
              >
                <TiltCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
