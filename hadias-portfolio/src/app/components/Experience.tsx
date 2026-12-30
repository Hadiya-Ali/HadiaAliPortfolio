
"use client";

import { motion } from "framer-motion";

const experiences = [
 {
    title: "9t5 Pvt. Ltd., Lahore",
    skill: "FRONTEND WEB DEVELOPER INTERN ",
    text: "Contributed to the development of a job-oriented web platform using Next.js and TypeScript, building responsive user interfaces, and enhancing application workflows. Assisted in modernizing the codebase through React and Next.js upgrades, migrated styling from CSS to Tailwind CSS, and focused on clean, scalable, and maintainable frontend development.",
  },
  {
    title: "9t5 Pvt. Ltd., Lahore",
    skill: "FRONTEND WEB DEVELOPER INTERN ",
    text: "Built a strong foundation in web development through projects using HTML, CSS, and JavaScript before advancing to React and Next.js for modern frontend development. Developed responsive web applications, including a coffee ordering platform with Firebase authentication and dynamic data integration, while strengthening skills in component-based design and user experience.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-10">
        {/* Left Content */}
        <div>
          <div className="mb-6 h-1 w-24 bg-[var(--color-green)]" />

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-[var(--color-mint)] sm:text-sm sm:tracking-[0.38em]">
            Experience
          </p>

          <h2 className="max-w-xl text-3xl font-black leading-tight text-(var[--color-text]) sm:text-4xl md:text-5xl">
            Practical Work With a Creative Edge
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-[var(--color-muted)]">
            I have a strong interest in UI/UX design, frontend and fullstack web development, where I enjoy creating clean, intuitive, and user-centered interfaces.
          </p>
        </div>

        {/* Right Content */}
        <div className="relative space-y-8 lg:min-h-[520px] lg:space-y-0">
          <div className="absolute left-20 top-0 hidden h-full w-px bg-[var(--color-line)] lg:block" />

          {experiences.map((item, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              className={`relative flex flex-col gap-5 sm:flex-row sm:gap-7 ${
                index === 1 ? "lg:mt-14 lg:ml-28" : ""
              }`}
            >
              {/* Skill Circle */}
              <div className="grid min-h-28 w-full shrink-0 place-items-center rounded-[8px] border border-[var(--color-line)] bg-[var(--color-text)] p-5 text-center shadow-[0_24px_70px_#00000045] sm:h-40 sm:w-40 sm:rounded-full">
                <span className="text-lg font-black leading-tight text-[var(--color-bg)]">
                  {item.skill}
                </span>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-3">
                {/* Title Card */}
                <div className="w-fit rounded-xl border border-[var(--color-mint)]/30 bg-[var(--color-panel)] px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>

                {/* Description Card */}
                <div className="max-w-xl border-l-4 border-[var(--color-mint)] bg-[var(--color-panel)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
                  <p className="text-base leading-8 text-[var(--color-muted)]">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
