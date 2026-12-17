"use client";

import Image from "next/image";
import {
  Mail,
  ArrowRight,
  Crosshair,
  ChevronDown,
  Target,
  Layers,
  GraduationCap,
  Plane,
  Bot,
  BrainCircuit,
  FlaskConical,
  Cog,
  BarChart3,
  LucideLinkedin,
} from "lucide-react";
import NavBar from "./components/NavBar";
import AnimatedSection from "./components/AnimatedSection";
import SectionHeader from "./components/SectionHeader";
import TeamMember from "./components/TeamMember";
import ObfuscatedMailLink from "./components/ObfuscatedMailLink";

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */

const USE_CASES = [
  {
    icon: Crosshair,
    tag: "CUAS",
    title: "Counter-Drone Systems",
    description:
      "AI software for turret, rocket, and interceptor drone control in counter-UAS operations.",
    points: [
      "AI-enhanced effector control",
      "Real-time tracking and interception",
      "Multi-effector coordination",
    ],
  },
  {
    icon: Plane,
    tag: "UXG",
    title: "Unmanned Systems",
    description:
      "Autonomous decision-making for unmanned ground, air, and maritime platforms operating in contested environments.",
    points: [
      "GPS-denied autonomous navigation",
      "Tactical swarm coordination",
      "Adaptive mission re-planning",
    ],
  },
  {
    icon: Bot,
    tag: "ROBOTICS",
    title: "AI-Controlled Robotics",
    description:
      "Intelligent control for industrial robotic systems where precision, speed, and adaptability are critical. Defence and civil applications.",
    points: [
      "High-speed pick-and-place optimisation",
      "Force-sensitive assembly control",
      "Automated quality inspection",
    ],
  },
];

const APPROACH_STEPS = [
  {
    icon: FlaskConical,
    title: "Explore",
    description:
      "Identify the right use case and define the problem jointly with the client.",
  },
  {
    icon: Layers,
    title: "Simulate",
    description:
      "Build high-fidelity simulation environments to train and validate safely.",
  },
  {
    icon: BrainCircuit,
    title: "Train",
    description:
      "Develop AI agents that learn to decide well under real-world constraints.",
  },
  {
    icon: Cog,
    title: "Integrate",
    description:
      "Deploy as a software component that enhances existing systems, not replaces them.",
  },
];

const TEAM = [
  {
    name: "Dr. Pascal Leroy",
    role: "Co-Founder, CEO",
    image: "/images/team/pascal_leroy.webp",
    socials: [
      { type: "website" as const, url: "https://paleroy.github.io/" },
      { type: "linkedin" as const, url: "https://linkedin.com/in/pasleroy" },
      { type: "x" as const, url: "https://x.com/paleroy" },
    ],
  },
  {
    name: "Prof. Damien Ernst",
    role: "Co-Founder, CSO",
    image: "/images/team/damien_ernst.jpg",
    socials: [
      { type: "website" as const, url: "https://damien-ernst.be/" },
      { type: "linkedin" as const, url: "https://linkedin.com/in/damienernst" },
      { type: "x" as const, url: "https://x.com/DamienERNST1" },
    ],
  },
  {
    name: "Arthur Louette",
    role: "Co-Founder",
    image: "/images/team/arthur_louette.png",
    socials: [
      { type: "website" as const, url: "https://louettearthur.github.io/" },
      { type: "linkedin" as const, url: "https://www.linkedin.com/in/arthur-louette/" },
      { type: "x" as const, url: "https://x.com/arthurlouette" },
    ],
  },
];

const SERVICES = [
  {
    icon: BrainCircuit,
    title: "Machine Learning Engineering",
    description:
      "Computer vision pipelines, large language model fine-tuning, and predictive analytics tailored to your operational data.",
  },
  {
    icon: Layers,
    title: "Simulation Development",
    description:
      "Design and refinement of high-fidelity simulation environments for training, testing, and validating autonomous systems.",
  },
  {
    icon: FlaskConical,
    title: "Bespoke R&D",
    description:
      "End-to-end applied research following our product pipeline — from problem scoping through simulation to deployed AI agents.",
  },
];

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */

export default function Home() {
  return (
    <>
      <NavBar />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center justify-center gradient-mesh overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/[0.02] rounded-full blur-3xl" />
        </div>

        <div className="section-container text-center relative z-10 max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="mb-10">
              <Image
                src="/images/belerion-logo.png"
                alt="Belerion"
                width={700}
                height={200}
                className="h-28 md:h-44 w-auto mx-auto invert"
                priority
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.1] mb-8">
              The AI Defence Company
              <br />
              <span className="text-accent">Empowering Operators</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto leading-relaxed mb-12">
              {/*AI control software for defence systems and unmanned platforms.*/}
              Better real-world decisions under uncertainty.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#solutions"
                className="group px-8 py-3.5 bg-accent text-bg-dark font-medium tracking-wide hover:bg-accent-hover transition-all duration-200 flex items-center gap-2"
              >
                Our Products
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 border border-border-dark text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all duration-200"
              >
                Get in Touch
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.9}>
            <a
              href="#about"
              className="inline-flex flex-col items-center gap-2 mt-20 text-text-tertiary hover:text-accent transition-colors"
              aria-label="Scroll down"
            >
              <ChevronDown size={16} className="animate-bounce" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════ 01 — ABOUT ═══════════ */}
      <section id="about" className="section-light">
        <div className="section-divider-light" />
        <div className="section-container">
          <div className="max-w-3xl">
            <AnimatedSection>
              <p className="text-2xl md:text-3xl font-display font-semibold text-text-dark leading-snug mb-8">
                A Belgian startup building{" "}
                <span className="text-accent">
                  AI control software
                </span>{" "}
                for defence and civil autonomous systems.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="text-text-dark-secondary leading-relaxed mb-12">
                Our products target situations where conditions are unpredictable
                and decisions need to be fast: counter-drone operations, unmanned
                platforms, and robotic systems. Built on reinforcement learning,
                our software learns to make good decisions under uncertainty
                and integrates directly into existing platforms.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-3 gap-6">
              <AnimatedSection delay={0.2}>
                <div className="border-l-2 border-accent pl-5">
                  <p className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-2">
                    Research-Driven
                  </p>
                  <p className="text-base text-text-dark-secondary leading-relaxed">
                    Built on years of academic research and collaboration with
                    European defence actors.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="border-l-2 border-accent pl-5">
                  <p className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-2">
                    Product-Driven
                  </p>
                  <p className="text-base text-text-dark-secondary leading-relaxed">
                    Scalable software products, deployable as licences,
                    designed to integrate into your existing systems.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <div className="border-l-2 border-accent pl-5">
                  <p className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-2">
                    European
                  </p>
                  <p className="text-base text-text-dark-secondary leading-relaxed">
                    Based in Belgium. Built for European operational and
                    sovereignty requirements.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ 02 — SOLUTIONS ═══════════ */}
      <section id="solutions" className="section-dark">
        <div className="section-divider" />
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader title="What We Build" />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {USE_CASES.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <AnimatedSection key={uc.tag} delay={0.1 * (i + 1)}>
                  <div className="group relative h-full border border-border-dark bg-bg-dark-card hover:border-accent/30 transition-all duration-500 p-8">
                    <span className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase">
                      {uc.tag}
                    </span>

                    <div className="w-12 h-12 border border-accent/30 flex items-center justify-center text-accent mt-4 mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-text-primary mb-3">
                      {uc.title}
                    </h3>

                    <p className="text-base text-text-secondary leading-relaxed mb-6">
                      {uc.description}
                    </p>

                    <div className="space-y-2">
                      {uc.points.map((point) => (
                        <div key={point} className="flex items-start gap-2">
                          <span className="w-1 h-1 bg-accent rounded-full mt-2 shrink-0" />
                          <span className="text-base text-text-secondary">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ 03 — APPROACH ═══════════ */}
      <section id="approach" className="section-light">
        <div className="section-divider-light" />
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader  title="How We Work" light />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimatedSection key={step.title} delay={0.1 * (i + 1)}>
                  <div className="relative h-full p-6 border border-border-light bg-bg-light-card hover:border-accent/40 hover:shadow-lg transition-all duration-500 flex flex-col">
                    <div className="w-10 h-10 border border-accent/30 flex items-center justify-center text-accent mb-4">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-text-dark mb-2">
                      {step.title}
                    </h3>
                    <p className="text-base text-text-dark-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section className="section-dark">
        <div className="section-divider" />
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader title="Services" />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-text-secondary max-w-2xl mb-12">
              Beyond our products, we offer specialist engineering services for both defence and civil sectors.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <AnimatedSection key={service.title} delay={0.1 * (i + 1)}>
                  <div className="p-8 border border-border-dark bg-bg-dark-card hover:border-accent/30 transition-all duration-500">
                    <div className="w-10 h-10 border border-accent/30 flex items-center justify-center text-accent mb-5">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-base text-text-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ 04 — TEAM ═══════════ */}
      <section id="team" className="section-dark">
        <div className="section-divider" />
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader title="Core Team" />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-text-secondary max-w-2xl mb-12">
              Founded by AI researchers and engineers shaping the future
              of defence technology.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {TEAM.map((member, i) => (
              <TeamMember key={member.name} {...member} delay={0.15 * (i + 1)} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 05 — CONTACT ═══════════ */}
      <section id="contact" className="section-light">
        <div className="section-divider-light" />
        <div className="section-container">
          <div className="max-w-2xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-text-dark mb-6">
                Contact Us
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-4 justify-center">
                <ObfuscatedMailLink
                  encoded="aW5mb0BiZWxlcmlvbi5haQ=="
                  className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-bg-dark font-medium tracking-wide hover:bg-accent-hover transition-all duration-200 text-lg"
                >
                  <Mail size={18} />
                </ObfuscatedMailLink>

                <a
                  href="https://linkedin.com/company/belerion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-bg-dark font-medium tracking-wide hover:bg-accent-hover transition-all duration-200 text-lg"
                >
                  <LucideLinkedin size={18} />
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="section-dark border-t border-border-dark">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image
              src="/images/belerion-logo.png"
              alt="Belerion"
              width={100}
              height={28}
              className="h-5 w-auto invert opacity-60"
            />
          </div>
          <p className="text-xs text-text-tertiary text-center md:text-right">
            © {new Date().getFullYear()} Belerion SRL · BCE 1027.501.796 ·{" "}
            <ObfuscatedMailLink
              encoded="aW5mb0BiZWxlcmlvbi5haQ=="
              className="hover:text-text-secondary transition-colors duration-200"
              showAddress
            />
          </p>
        </div>
      </footer>
    </>
  );
}
