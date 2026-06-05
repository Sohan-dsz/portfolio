"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Search, X, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { certifications, type Certification } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Certifications() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Certification | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certifications;
    return certifications.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="certifications" className="section-padding relative">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & Badges"
          description="Verified certifications across cloud, AI/ML, and Salesforce."
        />

        <Reveal>
          <div className="mx-auto mb-10 flex max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 backdrop-blur-md focus-within:border-neon-cyan/50">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search certifications…"
              className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.05}>
              <button
                onClick={() => setSelected(cert)}
                className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-md transition-all hover:-translate-y-1 hover:border-neon-cyan/50 hover:shadow-2xl hover:shadow-neon-purple/20"
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    cert.gradient
                  )}
                />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                      <Award className="h-6 w-6 text-neon-cyan" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-muted-foreground">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            No certifications match “{query}”.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-card p-8 text-center shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
              <div
                className={cn(
                  "mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br",
                  selected.gradient
                )}
              >
                <BadgeCheck className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold">{selected.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Issued by {selected.issuer}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-3 py-1 text-xs text-neon-cyan">
                  {selected.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                  {selected.year}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
