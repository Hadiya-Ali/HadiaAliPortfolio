"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaFigma, FaGithub } from "react-icons/fa";

type EmbeddedProject = {
  title: string;
  summary: string;
  details: string;
  image?: string;
  images?: string[];
  tags: string[];
  figma?: {
    label: string;
    url: string;
  }[];
  github?: string;
  reverse?: boolean;
};

const projects: EmbeddedProject[] = [
  {
    title: "CyberShield – Cybersecurity Awareness & Incident Reporting Platform (Final Year Project)",
    summary:
      "CyberShield is a web-based platform designed to educate users and organizations about phishing threats through multilingual (English & Urdu) training, quizzes, certifications, and real-world phishing simulations across email, WhatsApp (smishing), and voice (vishing). ",
    details:
      " Designed a bilingual (English & Urdu) cybersecurity awareness platform in Figma, focusing on accessible and user-friendly experiences for phishing education and incident reporting. Created high-fidelity prototypes and role-based dashboards featuring analytics, learning scoring, progress tracking, and gamification elements. Developed a consistent design system with support for both left-to-right and right-to-left interfaces, ensuring a seamless experience across languages and user groups.",
    images: ["/Client Admin (1).png", "/Client Admin.png"],
    tags: ["Figma", "Prototyping", "Bilingual UX (English & Urdu)", "User Flow Design"],
    
    figma: [
    {
      label: "EN",
      url: "https://www.figma.com/design/szFXsQvPQSxjLSvBb8s4Y2/CyberShield?node-id=0-1&t=n3xYbT7lWavzbFAl-1"
    },
    {
      label: "UR",
      url: "https://www.figma.com/design/Z1pCtMuDx3tucttlemwpnO/CyberShield-in-urdu?node-id=0-1&t=Rv7sbB0sC1fykURg-1"
    }
  ],
    github: "https://github.com/AimenMunawarDeveloper/Cybershield-Frontend"
  },
  {
    title: "Pawsome",
    summary:
      "AI-powered pet care application designed to help cat owners monitor health, manage care records, and receive personalized recommendations through an intelligent assistant.",
    details: "Designed UI/UX in Figma for a mobile application that enables users to create cat profiles, log daily activities, track health indicators and stress levels, maintain vaccination and medical records, and locate nearby veterinary services. Developed high-fidelity prototypes with a focus on intuitive navigation, engaging interactions, and efficient pet health management.",
    images: ["/Onboarding 3.png"],
    tags: ["Figma", "Prototyping", "Mobile UI Design"],
    reverse: true,
    
    figma: [
    {
      label: "EN",
      url: "https://www.figma.com/design/TncLwqt77LUKK07c5cEiVS/AI-Cat-Health-Assistant?node-id=0-1&t=V7yEJnUrGypB24wM-1"
    }
    
  ],
    github: "https://github.com/AimenMunawarDeveloper/Pawsome---AI-Powered-Cat-Health-Assistant"
  },
  {
    title: "Text-To-Image Generation",
    summary:
      "Single-page AI text-to-image generation interface featuring a neon cyberpunk-inspired visual style, designed to provide a seamless and immersive creative experience across both light and dark modes.",
    details: "Designed the complete UI/UX in Figma, which includes high-fidelity prototype. Created a distinctive cyberpunk-inspired visual identity through custom color palettes, typography, and reusable components while maintaining consistency across light and dark themes. The interface integrates a hero section, prompt-based image generation workflow, image gallery, and image history into a single-page experience, focusing on accessibility, and user engagement.",
    images: ["/DarkMode.png", "/LightMode.png"],
    tags: ["Figma", "Typography", "High-Fidelity Prototyping"],

    
    figma: [
    {
      label: "EN",
      url: "https://www.figma.com/design/iTT8qKb9Adi29PoO0p5o8u/Text-to-image-gen-page?node-id=0-1&t=SBxZkxP3ce6PyGJB-1"
    }
  ],
  },
  {
    title: "ProjectX – Academic Project Marketplace ",
    summary:
      "Digital marketplace platform that enables university students to buy and sell completed academic and technical projects, guides, and learning resources.",

    details:
      "Contributed to the UI/UX design and frontend development of the platform, creating Figma prototypes, responsive interfaces, and reusable components to ensure a consistent and intuitive user experience. Focused on clean navigation, accessibility, and user-centered design while collaborating on frontend implementation and testing to improve application reliability and performance.",
    images: ["/Collection.png", "/Home Page.png"],
    tags: ["Figma", "High-fidelity","Mid-fidelity"],
    reverse: true,
    
    figma: [
    {
      label: "EN",
      url: "https://www.figma.com/design/kK49fPeX1kf0wRNhsTfmzH/Project-X---Mid-Fidelity-Design?node-id=0-1&t=bpKoHy3biKTLC7yG-1"
    },
  {
      label: "EN",
      url: "    https://www.figma.com/design/XHxAIQuezauePKDqA5Ccvw/ProjectX--HighFidelity?node-id=0-1&t=QraSrUIE4zoglOKL-0"
    },
  ],
    github: "https://github.com/AimenMunawarDeveloper/Project-X/tree/new-changes"
  },


];

export function EmbeddedProjects() {
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [openImagesProject, setOpenImagesProject] = useState<string | null>(
    null,
  );

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute left-1/2 top-8 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--color-green)]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-10">
        <div className="mb-16 max-w-2xl">
          <div className="mb-6 h-1 w-24 bg-[var(--color-green)]" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-[var(--color-mint)] sm:text-sm sm:tracking-[0.38em]">
            Featured Projects
          </p>
          <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            UI/UX Design Projects
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-28">
          {projects.map((project) => {
            const isOpen = openProject === project.title;
            const projectImages = project.images ?? (project.image ? [project.image] : []);
            const hasImages = projectImages.length > 0;
            const hasMoreImages = projectImages.length > 1;
            const showMoreImages = openImagesProject === project.title;

            return (
              <motion.article
                key={project.title}
                initial={{
                  opacity: 0,
                  x: projects.indexOf(project) % 2 === 0 ? 120 : -120,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
                viewport={{ once: true, amount: 0.25 }}
                className={`relative grid items-start gap-8 lg:min-h-[520px] lg:gap-10 ${hasImages
                  ? project.reverse
                    ? "lg:grid-cols-[minmax(0,1fr)_380px]"
                    : "lg:grid-cols-[380px_minmax(0,1fr)]"
                  : "lg:grid-cols-1"
                  }`}
              >
                {hasImages && (
                  <div
                    className={
                      project.reverse
                        ? "lg:col-start-2"
                        : "lg:col-start-1"
                    }
                  >
                    <div className="relative h-[420px] lg:h-[520px] overflow-hidden rounded-[12px] border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_30px_90px_#00000055]">
                      <Image
                        src={projectImages[0]}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-contain p-3 transition duration-300 hover:scale-[1.02]"
                      />
                    </div>

                    {hasMoreImages && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenImagesProject(
                            showMoreImages ? null : project.title
                          )
                        }
                        className="mt-4 rounded-full border border-[var(--color-mint)]/50 px-5 py-2 text-sm font-black text-[var(--color-mint)] transition hover:border-[var(--color-mint)] hover:bg-[var(--color-mint)] hover:text-[var(--color-bg)]"
                        aria-expanded={showMoreImages}
                      >
                        {showMoreImages
                          ? "Hide images"
                          : "View more images"}
                      </button>
                    )}

                    {showMoreImages && (
                      <div className="mt-4 grid gap-4">
                        {projectImages.slice(1).map((image) => (
                          <div
                            key={image}
                            className="relative h-64 overflow-hidden rounded-[12px] border border-[var(--color-line)] bg-[var(--color-panel)]"
                          >
                            <Image
                              src={image}
                              alt={`${project.title} additional preview`}
                              fill
                              sizes="(min-width: 1024px) 33vw, 100vw"
                              className="object-contain p-2"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div
                  className={`relative ${project.reverse
                    ? "lg:col-start-1 lg:row-start-1 lg:text-right"
                    : "lg:col-start-2"
                    }`}
                >
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.22em] text-[var(--color-mint)] sm:tracking-[0.32em]">
                    Featured Project
                  </p>

                  <div className="flex items-start justify-between gap-4">
                    
                    <h3 className="text-2xl font-black text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 shrink-0">
  {project.figma?.map((file) => (
  <a
    key={file.url}
    href={file.url}
    target="_blank"
    rel="noopener noreferrer"
    className="
      flex items-center gap-2 rounded-full
      border border-[var(--color-line)]
      bg-white/5 px-3 py-2
      text-xs font-bold text-[var(--color-mint)]
      transition-all duration-300
      hover:border-[var(--color-mint)]
      hover:shadow-[0_0_20px_rgba(193,160,172,0.4)]
    "
  >
    <FaFigma size={14} />
   Figma
  </a>
))}

  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View GitHub Repository"
      className="
        group flex h-11 w-11 items-center justify-center
        rounded-full border border-[var(--color-line)]
        bg-white/5 backdrop-blur-xl
        text-[var(--color-text)]
        transition-all duration-300
        hover:scale-110
        hover:border-[var(--color-mint)]
        hover:text-[var(--color-mint)]
        hover:shadow-[0_0_25px_rgba(193,160,172,0.5)]
      "
    >
      <FaGithub size={18} />
      
    </a>
  )}
</div>

                   
                  </div>

                  <div className="mt-5 rounded-[12px] border border-white/10 bg-[#10231f]/88 p-5 text-left shadow-[0_24px_70px_#00000045] backdrop-blur-xl sm:p-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-mint)]">
                      Summary
                    </h4>

                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--color-muted)]">
                      {project.summary}
                    </p>

                    {isOpen && (
                      <div className="mt-5 border-t border-[var(--color-line)] pt-5">
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-mint)]">
                          Details
                        </h4>

                        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--color-muted)]">
                          {project.details}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setOpenProject(
                          isOpen ? null : project.title
                        )
                      }
                      className="mt-5 rounded-full border border-[var(--color-mint)]/50 px-5 py-2 text-sm font-black text-[var(--color-mint)] transition hover:border-[var(--color-mint)] hover:bg-[var(--color-mint)] hover:text-[var(--color-bg)]"
                      aria-expanded={isOpen}
                    >
                      {isOpen ? "Show less" : "Read more"}
                    </button>
                  </div>

                  <div
                    className={`mt-5 flex flex-wrap gap-3 ${project.reverse && hasImages
                      ? "lg:justify-end"
                      : ""
                      }`}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--color-line)] bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-mint)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
