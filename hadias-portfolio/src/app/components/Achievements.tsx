
"use client";

import { motion } from "framer-motion";

const achievements = [
  {
    number: "01",
    label: "BEST FINAL YEAR PROJECT",
    title: "Rector's",
    highlight: "Gold Medal",
    subtitle: "BEST FINAL YEAR PROJECT · SOFTWARE ENGINEERING",
    description:
      "A proud recognition awarded for Best Final Year Project in Software Engineering. A milestone celebrating the dedication, innovation, and hard work behind CyberShield.",
    year: "2026",
    type: "gold",
  },
  {
    number: "02",
    label: "PROJECT RECOGNITION",
    title: "3rd Best",
    highlight: "Industrial Project",
    subtitle: "SEECS OPEN HOUSE · 2026",
    description:
      "Secured 3rd position in Software Engineering at the SEECS Open House 2026, where CyberShield was showcased among the graduating projects.",
    year: "2026",
    type: "silver",
  },
];

function MedalDecoration({ second = false }: { second?: boolean }) {
  return (
    <div className="relative grid h-48 w-48 shrink-0 place-items-center sm:h-56 sm:w-56">

      {/* Outer rings */}
      <div className="absolute inset-0 rounded-full border border-[var(--color-mint)]/20" />

      <div className="absolute inset-3 rounded-full border border-dashed border-[var(--color-mint)]/30 transition-transform duration-1000 group-hover:rotate-45" />

      <div className="absolute inset-7 rounded-full border border-[var(--color-mint)]/40" />

      {/* Ribbon shapes */}
      <div
        className={`absolute -bottom-1 left-[30%] h-16 w-8 -rotate-12 border border-[var(--color-mint)]/30 ${
          second ? "bg-[var(--color-green)]" : "bg-[var(--color-mint)]/50"
        }`}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
      />

      <div
        className={`absolute -bottom-1 right-[30%] h-16 w-8 rotate-12 border border-[var(--color-mint)]/30 ${
          second ? "bg-[var(--color-deep)]" : "bg-[var(--color-green)]"
        }`}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
      />

      {/* Medal */}
      <div className="relative z-10 grid h-28 w-28 place-items-center rounded-full border border-[var(--color-mint)]/60 bg-[var(--color-deep)] shadow-[0_0_45px_rgba(193,160,172,0.15)] sm:h-32 sm:w-32">
        <div className="grid h-24 w-24 place-items-center rounded-full border border-[var(--color-mint)]/30 sm:h-28 sm:w-28">
          <div className="text-center">
            <span className="block text-4xl text-[var(--color-mint)]">
              {second ? "✧" : "✦"}
            </span>
            <span className="mt-1 block text-[9px] font-bold tracking-[0.25em] text-[var(--color-text)]">
              {second ? "MERIT" : "EXCELLENCE"}
            </span>
          </div>
        </div>
      </div>

      {/* Decorative stars */}
      <span className="absolute left-0 top-10 text-sm text-[var(--color-mint)]/60">
        ✧
      </span>
      <span className="absolute right-1 top-6 text-xs text-[var(--color-mint)]/50">
        ✦
      </span>
      <span className="absolute bottom-8 right-0 text-sm text-[var(--color-mint)]/60">
        ✧
      </span>
    </div>
  );
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-48 top-40 h-[450px] w-[450px] rounded-full bg-[var(--color-green)]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 h-[450px] w-[450px] rounded-full bg-[var(--color-mint)]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-12 bg-[var(--color-mint)]" />
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--color-mint)]">
              Achievements & Recognition
            </p>
          </div>

          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-[var(--color-text)] sm:text-6xl lg:text-7xl">
              Hard work
              <span className="block font-light italic text-[var(--color-mint)]">
                Worth celebrating.
              </span>
            </h2>

            
          </div>
        </motion.div>

        {/* Awards */}
        <div className="space-y-8">

          {achievements.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{
                opacity: 0,
                y: 55,
                x: index === 0 ? -15 : 15,
              }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_25px_80px_rgba(0,0,0,0.18)] ${
                index === 1 ? "md:ml-20" : "md:mr-20"
              }`}
            >
              {/* Large background number */}
              <span className="pointer-events-none absolute -right-3 -top-12 select-none text-[180px] font-black leading-none text-[var(--color-text)]/[0.035] sm:text-[230px]">
                {item.number}
              </span>

              {/* Top label */}
              <div className="relative flex items-center justify-between border-b border-[var(--color-line)] px-6 py-4 sm:px-10">
                <span className="text-[10px] font-bold tracking-[0.3em] text-[var(--color-mint)] sm:text-xs">
                  {item.label}
                </span>

                <span className="text-xs tracking-[0.2em] text-[var(--color-muted)]">
                  {item.year}
                </span>
              </div>

              {/* Main content */}
              <div className="relative flex flex-col items-center gap-10 px-6 py-12 sm:px-10 md:flex-row md:gap-14 md:py-14">

                {/* Medal visual */}
                <div className="relative flex w-full shrink-0 justify-center md:w-56">
                  <MedalDecoration second={index === 1} />
                </div>

                {/* Divider */}
                <div className="hidden h-48 w-px bg-[var(--color-line)] md:block" />

                {/* Award details */}
                <div className="relative max-w-xl text-center md:text-left">
                  <p className="mb-5 text-[10px] font-bold tracking-[0.28em] text-[var(--color-mint)] sm:text-xs">
                    {item.subtitle}
                  </p>

                  <h3 className="text-4xl font-black leading-[1.12] text-[var(--color-text)] sm:text-5xl lg:text-6xl">
                    {item.title}
                    <span className="block font-light italic text-[var(--color-mint)]">
                      {item.highlight}
                    </span>
                  </h3>

                  <p className="mt-7 max-w-lg text-sm leading-8 text-[var(--color-muted)] sm:text-base">
                    {item.description}
                  </p>

                  {/* Bottom detail */}
                  <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
                    <div className="h-px w-10 bg-[var(--color-mint)]" />
                    <span className="text-[10px] font-bold tracking-[0.25em] text-[var(--color-mint)]">
                      A MOMENT TO REMEMBER
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="h-[2px] w-0 bg-[var(--color-mint)] transition-all duration-700 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        

      </div>
    </section>
  );
}
