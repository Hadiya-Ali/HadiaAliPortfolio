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
            " CyberShield is a comprehensive cybersecurity awareness and incident reporting platform that combines phishing simulations across email, WhatsApp, and voice channels with an integrated learning management system featuring quizzes, certifications, and a unified learning score. The platform supports both English and Urdu, incorporates gamification through points, badges, and leaderboards, and provides role-based dashboards with analytics and reporting capabilities. It also includes an incident reporting system, an AI-powered support chatbot powered by Gemini, and multi-tenant organization management to support organizations of varying sizes.",
        images: ["/cybershield.png"],
        tags: [
            "Next.js",
            "TypeScript",
            "Node.js",
            "ExpressJS",
            "MongoDB Atlas",
            "Clerk",
            "AWS",
            "Twilio",
            "Nodemailer",
            "Gemini API",
            "Dialogflow ES",
            "ElevenLabs",
            "Cloudinary",
            "Vercel",
            "LLM Integration",
            "Git",
            "Figma",
        ],


        github: "https://github.com/AimenMunawarDeveloper/Cybershield-Frontend"
    },
    {
        title: "Pawsome – AI-Powered Cat Health Assistant",

        summary:
            "Mobile application designed to help cat owners manage pet health, daily care routines, medical records, and veterinary support through an AI-powered assistant.",

        details:
            "Pawsome is an AI-powered cat healthcare application that helps pet owners manage their cats' wellbeing through a single platform. The application provides secure user accounts, personalized pet profiles, vaccination and medical record tracking, health history management, daily care reminders, and task scheduling. Users can access nearby veterinary clinics through integrated maps, receive AI-assisted guidance for common pet health concerns, and maintain organized health information for multiple pets. The platform combines healthcare management, location-based veterinary support, and intelligent assistance to simplify responsible pet ownership and improve overall pet care.",
        images: ["/Pawesome.jpeg"],
        tags: [
            "Flutter",
            "Dart",
            "Firebase",
            "Firestore",
            "Groq",
            "Mobile App Development",
            "Authentication",
            "OpenstreetMap",
            "UI/UX Design",
        ],
        reverse: true,
        github: "https://github.com/AimenMunawarDeveloper/Pawsome---AI-Powered-Cat-Health-Assistant"
    },
    {
        title: "Craftsy – E-Commerce Platform for Rural Women Artisans",
        summary:
            "Full-stack e-commerce platform developed to empower rural women artisans by providing an online marketplace to showcase, promote, and sell handmade products to a wider audience.",

        details:
            "Contributed to the frontend development of Craftsy using React, focusing on creating intuitive user journeys, smooth navigation, and visually appealing interfaces. Implemented responsive, mobile-first designs with Tailwind CSS, ensuring a seamless experience across desktops, tablets, and mobile devices. Built reusable UI components and optimized layouts using Flexbox and CSS Grid to improve maintainability and scalability. Conducted frontend unit testing with Jest to validate component behavior, enhance application reliability, and support long-term code quality. Collaborated with team members in an Agile environment to integrate frontend features with backend services and deliver a cohesive e-commerce experience.",
        images: ["/Craftsy.jpeg"],
        tags: [
            "React",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "JWT",
            "MongoDB Atlas",
            "Cloudinary",
            "Jest",
            "Playwright",
            
        ],

        github: "https://github.com/mkhan429419/Web-Engineering-Project-Ecommerce-Platform"
    },

    {
        title: "Vynx – Microservices-Based Video Streaming Platform ",
        summary:
            "Short-form video streaming platform built using a microservices architecture to deliver scalable, high-performance content sharing and media streaming experiences.",
        details: "Contributed to the development of Vynx, a microservices-based video streaming platform featuring secure user authentication, video upload and playback functionality, and cloud-based media management. Developed responsive frontend interfaces using Next.js and Tailwind CSS, integrated Firebase Authentication for secure user access, and implemented Cloudinary-based video storage with usage monitoring. Participated in deployment and testing workflows, helping ensure reliable production releases on Google Cloud Platform.",
        images: ["/vynx.png"],
        tags: [
            "Next.js",
            "TypeScript",
            "Firebase",
            "Node.js",
            "Express.js",
            "MongoDB Atlas",
            "Cloudinary",
            "Docker",
            "Google Cloud Platform",
            
        ],

        reverse: true,
        github: "https://github.com/Hadiya-Ali/Cloud-Computing-Project"
    },
    {
        title: "ProjectX – Academic Project Marketplace ",
        summary:
            "Digital marketplace platform designed for university students to buy and sell completed academic and technical projects, guides, documentation, and learning resources through a centralized and accessible online platform.",

        details:
      "Contributed to the UI/UX design and frontend development of the platform, creating Figma prototypes, responsive interfaces, and reusable components to ensure a consistent and intuitive user experience. Focused on clean navigation, accessibility, and user-centered design while collaborating on frontend implementation and testing to improve application reliability and performance.",

        images: ["/Collection.png", "/Home Page.png"],
        tags: [
            "React",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "JWT",
            "MongoDB Atlas",
            "Cloudinary",
            "Jest",
            "Playwright",
            "React Testing Library",
            "Figma"
        ],



        github: "https://github.com/AimenMunawarDeveloper/Project-X/tree/new-changes"
    },
    {
        title: "Crime Script Analysis Using NLP – Research Project ",
        summary:
            "Research-focused NLP project aimed at analyzing online scam reports to identify recurring fraud patterns and automatically generate structured crime scripts.",
        details: "Contributed to reproducing and enhancing an NLP-based system that clusters scam reports and extracts sequential scam workflows to uncover common scam behaviors. Worked on implementing transformer-based sentence embeddings to improve contextual similarity analysis and strengthened system reliability by incorporating security measures for protecting scam report data. The project combined natural language processing, machine learning, and graph-based analysis techniques to support large-scale scam pattern discovery.",

        tags: [
            "Python",
            "NLP",
            "Sentence Transformers",
            "PyTorch",
            "spaCy",
            "NLTK",
            "Gensim",
            "Scikit-learn",
            "NetworkX",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "RSA",
            "AES",
            "HMAC",
        ],
        reverse: true,


        github: "https://github.com/AimenMunawarDeveloper/Crime-Script-Analysis-Using-NLP"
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
                        Web Projects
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
                                className={`relative grid items-start gap-8 lg:gap-10 ${hasImages
                                    ? "lg:grid-cols-2"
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
                                        <div className="relative h-[260px] lg:h-[320px] overflow-hidden rounded-[12px] border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_30px_90px_#00000055]">
                                            <Image
                                                src={projectImages[0]}
                                                alt={`${project.title} preview`}
                                                fill
                                                sizes="(min-width: 1024px) 33vw, 100vw"
                                                className="object-cover transition duration-300 hover:scale-[1.03]"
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
