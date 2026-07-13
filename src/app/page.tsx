'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { ArrowRight, Download, CheckCircle, Sparkles, Server, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProjectCardImage } from '@/components/ui/ProjectCardImage';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { FadeIn } from '@/components/ui/FadeIn';
import { PROJECTS, PROCESS_STEPS } from '@/lib/constants';

export default function HomePage() {
  // Grab spotlight project and next 3 projects
  const spotlightProject = PROJECTS[0];
  const subgridProjects = PROJECTS.slice(1, 4);
  
  const techChips = [
    "React", "Next.js", "Node.js", "TypeScript", "MySQL", "OpenAI", "Python", "n8n Automation"
  ];

  const trustTechs = [
    { name: "React", icon: "React" },
    { name: "Next.js", icon: "Next.js" },
    { name: "Node.js", icon: "Node.js" },
    { name: "TypeScript", icon: "TypeScript" },
    { name: "Tailwind CSS", icon: "Tailwind" },
    { name: "MySQL", icon: "MySQL" },
    { name: "MongoDB", icon: "MongoDB" },
    { name: "OpenAI", icon: "OpenAI" },
    { name: "Python", icon: "Python" },
    { name: "Git", icon: "Git" },
    { name: "GitHub", icon: "GitHub" },
    { name: "REST APIs", icon: "REST APIs" }
  ];

  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const track = marqueeTrackRef.current;

    if (!track) {
      return;
    }

    const totalWidth = track.scrollWidth / 2;

    marqueeTimelineRef.current = gsap.timeline({ repeat: -1, defaults: { ease: 'none' } });
    marqueeTimelineRef.current.to(track, {
      x: -totalWidth,
      duration: 18,
      ease: 'none'
    });
  }, []);

  const pauseMarquee = () => {
    marqueeTimelineRef.current?.pause();
  };

  const resumeMarquee = () => {
    marqueeTimelineRef.current?.play();
  };

  const marqueeItems = [...trustTechs, ...trustTechs];

  return (
    <div className="space-y-32 pb-24 relative dot-grid-bg">
      
      {/* 1. Left-aligned Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        <FadeIn delay={0.05}>
          <div className="max-w-4xl space-y-8 text-left">
            {/* Amber eyebrow rule accent */}
            <div className="w-12 h-[2px] bg-primary-accent" />
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-primary-text leading-[1.1] font-sans">
              Hi, I&apos;m Shweta. A Full Stack <span className="font-sans italic font-normal text-primary-accent">Software</span> Engineer & AI Developer.
            </h1>

            <p className="text-lg sm:text-xl text-secondary-text max-w-2xl leading-relaxed">
              I design and build scalable web applications, custom software, AI-powered solutions, admin dashboards, automation workflows, and modern digital experiences that help businesses grow.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full gap-2">
                  Let&apos;s Build Together <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/projects" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  View Projects
                </Button>
              </Link>
             
            </div>

            {/* Technology chips */}
            <div className="flex flex-wrap gap-2 pt-4">
              {techChips.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-badge bg-surface-raised border border-border-custom text-xs font-semibold text-secondary-text hover:text-primary-accent hover:border-primary-accent/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-border-custom max-w-3xl">
              <div>
                <div className="text-3xl font-extrabold text-primary-text">1+</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-text mt-1">Years Exp</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-primary-text">Multiple</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-text mt-1">Deployments</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-primary-text">Full Stack</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-text mt-1">Capability</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-primary-text">AI Powered</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-text mt-1">Integrations</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 2. Trust Section (Marquee row with Amber borders) */}
      <section className="border-y border-primary-accent/15 py-10 bg-white overflow-hidden">
        <FadeIn delay={0.08}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="inline-block text-[11px] font-bold uppercase tracking-widest text-muted-text"
            >
              Technologies I Use to Build Reliable Software
            </motion.span>
            <div
              onMouseEnter={pauseMarquee}
              onMouseLeave={resumeMarquee}
              className="overflow-hidden px-4"
            >
              <div
                ref={marqueeTrackRef}
                className="flex w-max items-center gap-12 py-2 will-change-transform"
              >
                {marqueeItems.map((tech, index) => (
                  <div
                    key={`${tech.name}-${index}`}
                    className="flex flex-col items-center gap-1.5 shrink-0 group"
                  >
                    <span className="text-sm font-bold text-secondary-text hover:text-primary-accent grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-200">
                      {tech.name}
                    </span>
                    <span className="text-[9px] font-sans text-muted-text opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 3. About Section with Code Console illustration */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
                Building Scalable Software That Solves Real Business Problems
              </h2>
              <p className="text-secondary-text leading-relaxed">
                I am a Full Stack Software Engineer specializing in modern web development, backend systems, and AI-powered applications. I focus on building complete software solutions — from frontend UI to backend architecture, database design, and cloud deployment.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Custom Web Applications", "Interactive Dashboards",
                  "AI Support Chatbots", "n8n Workflow Automation",
                  "Secure JWT APIs", "Dynamic RBAC Mapping",
                  "Database Scheme Design", "Continuous Maintenances"
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2 text-sm text-primary-text font-medium">
                    <span className="w-1.5 h-1.5 bg-primary-accent rounded-full shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustrative Console Card */}
            <div className="bg-white border border-border-custom rounded-card p-6 shadow-card-resting space-y-6">
              <div className="flex items-center justify-between border-b border-border-custom pb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                </div>
                <span className="text-xs text-muted-text font-sans">shweta@engineering ~</span>
              </div>
              <div className="font-sans text-xs text-secondary-text space-y-2.5">
                <p className="text-primary-accent font-semibold">{"// Mission Statement"}</p>
                <p className="text-primary-text italic font-sans">&quot;I translate client business goals into highly functional, robust, and lightning-fast software code.&quot;</p>
                <br />
                <p className="text-slate-mid font-semibold">{"// Core Skillsets"}</p>
                <p className="text-primary-text">{"const engineer = {"}</p>
                <p className="text-primary-text">{"  frontend: [\"React.js\", \"Next.js\", \"TS\", \"Tailwind\"],"}</p>
                <p className="text-primary-text">{"  backend: [\"Node.js\", \"Express\", \"REST API\", \"JWT\"],"}</p>
                <p className="text-primary-text">{"  databases: [\"MySQL\", \"MongoDB\", \"Sequelize\"],"}</p>
                <p className="text-primary-text">{"  artificialIntel: [\"OpenAI API\", \"Prompt Engineering\"]"}</p>
                <p className="text-primary-text">{"};"}</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/*
      4. Services Grid (3-column grid, no inner CTAs, left-accent borders)
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
              Services I Offer
            </h2>
            <p className="text-secondary-text">
              Helping startups, businesses, and organizations build modern, scalable, and high-performance digital solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Custom Web Applications", desc: "Interactive dashboards, CRM panels, and portal solutions complete with authorization layers.", icon: <Server className="w-6 h-6 text-primary-accent" /> },
              { title: "AI Solutions & Chatbots", desc: "Integrate OpenAI APIs, smart prompt matrices, and vectors context grounding models.", icon: <Sparkles className="w-6 h-6 text-primary-accent" /> },
              { title: "Workflow Automation", desc: "Automate intake fields and data synchronization across software panels using n8n workflows.", icon: <Zap className="w-6 h-6 text-primary-accent" /> }
            ].map((s) => (
              <div 
                key={s.title}
                className="bg-white border border-border-custom p-6 rounded-card shadow-card-resting hover:shadow-card-hover hover:border-l-4 hover:border-l-primary-accent transition-all duration-150 flex flex-col space-y-4"
              >
                <div className="inline-flex p-3 bg-surface-raised rounded-card w-fit border border-border-custom">
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-primary-text">
                  {s.title}
                </h3>
                <p className="text-sm text-secondary-text leading-[1.6]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-10">
            <Link href="/services">
              <Button variant="text" className="gap-1.5 group text-sm font-semibold">
                Explore All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>
      */}

      {/* 5. Asymmetric Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
              Featured Work
            </h2>
            <p className="text-secondary-text">
              A curated showcase of complete software products, highlighting custom architecture, business impact, and modern technology.
            </p>
          </div>

          {/* Asymmetric Spotlight Row: Project 0 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white border border-border-custom rounded-card p-6 shadow-card-resting hover:shadow-card-hover transition-all duration-300 mb-8">
            <div className="overflow-hidden rounded-card border border-border-custom group">
              <ProjectCardImage slug={spotlightProject.slug} className="group-hover:scale-102 group-hover:opacity-95 transition-all duration-500 h-64 sm:h-80" />
            </div>
            
            <div className="space-y-4 lg:pl-6">
              <div className="flex justify-between items-center">
                <span className="bg-accent-soft text-accent-hover px-2.5 py-0.5 rounded-badge text-xs font-semibold">
                  {spotlightProject.category}
                </span>
                <span className="text-[10px] font-sans text-muted-text uppercase tracking-wider font-bold">Featured Spotlight</span>
              </div>
              
              <h3 className="text-2xl font-bold text-primary-text">
                {spotlightProject.name}
              </h3>
              
              <p className="text-sm text-secondary-text leading-relaxed">
                {spotlightProject.shortDescription}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {spotlightProject.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-sans text-secondary-text bg-surface-raised border border-border-custom px-2 py-0.5 rounded-badge">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link href={`/projects/${spotlightProject.slug}`}>
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs font-semibold">
                    Read Case Study
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Column subgrid below spotlight */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subgridProjects.map((project) => (
              <div 
                key={project.slug}
                className="group bg-white border border-border-custom rounded-card overflow-hidden shadow-card-resting hover:shadow-card-hover transition-all duration-300 flex flex-col h-full"
              >
                <div className="overflow-hidden">
                  <ProjectCardImage slug={project.slug} className="group-hover:scale-102 transition-transform duration-500" />
                </div>
                
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="bg-accent-soft text-accent-hover px-2.5 py-0.5 rounded-badge text-[11px] font-semibold">
                      {project.category}
                    </span>
                    {project['previewUrl'] ? (
                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9px] font-sans text-muted-text font-bold uppercase tracking-wider hover:text-primary-accent"
                      >
                        Preview
                      </a>
                    ) : (
                      <Link href={`/projects/${project.slug}`} className="text-[9px] font-sans text-muted-text font-bold uppercase tracking-wider hover:text-primary-accent">
                        Preview
                      </Link>
                    )}
                  </div>
                  
                  <h3 className="text-base font-bold text-primary-text group-hover:text-primary-accent transition-colors">
                    {project.name}
                  </h3>
                  
                  <p className="text-xs text-secondary-text line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[9px] font-sans text-secondary-text bg-surface-raised border border-border-custom px-1.5 py-0.5 rounded-badge">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 mt-auto">
                    <Link href={`/projects/${project.slug}`} className="w-full">
                      <Button variant="outline" size="sm" className="w-full text-xs font-semibold">
                        View Case Study
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-10">
            <Link href="/projects">
              <Button variant="text" className="gap-1.5 group text-sm font-semibold">
                Explore All Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* 6. Process Timeline (low-opacity numeral decorations) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
              My Engineering Process
            </h2>
            <p className="text-secondary-text">
              How I guide software projects from conceptualization and scope design down to deployment and long-term support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {PROCESS_STEPS.map((p) => (
              <div 
                key={p.step} 
                className="bg-white border border-border-custom rounded-card p-4 shadow-card-resting hover:border-primary-accent/40 transition-all duration-150 relative flex flex-col space-y-3 overflow-hidden group"
              >
                {/* Large low-opacity numeral decoration in background */}
                <div className="absolute top-1 right-2 text-4xl font-extrabold font-sans text-stone-100 select-none -z-10 group-hover:text-accent-soft/40 transition-colors">
                  {p.step}
                </div>
                
                <div className="flex justify-between items-center border-b border-border-custom pb-2">
                  <div className="flex items-center gap-1.5">
                    {/* Active step connector dot */}
                    <span className="w-1.5 h-1.5 bg-primary-accent rounded-full" />
                    <span className="text-xs font-sans font-bold text-primary-text">{p.step}</span>
                  </div>
                </div>
                
                <h3 className="text-xs font-bold text-primary-text">{p.title}</h3>
                <p className="text-[11px] text-secondary-text leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 7. Why Hire Me (3x3 value grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
              Why Hire Me?
            </h2>
            <p className="text-secondary-text">
              I combine robust software architectures with custom AI support modules to deliver high product outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Clean Code", desc: "Type-safe modular scripts leveraging strict ESLint metrics." },
              { title: "Scalable Architecture", desc: "Database indexes, connection managers, and route caching." },
              { title: "Performance Focused", desc: "Achieving near-perfect Core Web Vitals and sub-1s load times." },
              { title: "Responsive Design", desc: "Adaptable structures fully stable across all browser resolutions." },
              { title: "SEO Friendly", desc: "Automated dynamic sitemaps and JSON-LD structured schemas." },
              { title: "Security Aware", desc: "Safe JWT authorizations, input sanity parsers, and protected routes." },
              { title: "Fast Communication", desc: "Direct client intakes and responses within 24 business hours." },
              { title: "Reliable Delivery", desc: "Milestone-driven cycles ensuring products deploy on time." },
              { title: "Long-term Support", desc: "Maintenance contracts providing regular library upgrades." }
            ].map((item) => (
              <div 
                key={item.title} 
                className="bg-white border border-border-custom p-5 rounded-card shadow-card-resting hover:-translate-y-1 hover:shadow-card-hover transition-all duration-150 space-y-2 flex flex-col"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-primary-accent shrink-0" />
                  <h3 className="font-bold text-primary-text text-sm">{item.title}</h3>
                </div>
                <p className="text-xs text-secondary-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 8. FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text font-sans">
              Frequently Asked Questions
            </h2>
            <p className="text-secondary-text">
              Common questions from founders, recruiters, and clients looking to hire.
            </p>
          </div>
          <FaqAccordion />
        </FadeIn>
      </section>

      {/* 9. Warm CTA / Contact Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="border border-border-custom bg-white p-8 md:p-12 rounded-card text-center space-y-6 shadow-card-resting relative overflow-hidden">
            <h2 className="text-3xl font-extrabold tracking-tight text-primary-text sm:text-4xl font-sans">
              Let&apos;s Build Something Powerful Together
            </h2>
            <p className="text-base text-secondary-text max-w-xl mx-auto leading-relaxed">
              Have an idea? I can turn it into a fully functional product — from frontend styling and secure databases to deployment and custom AI integrations.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Send Message
                </Button>
              </Link>
              <Link href="/contact?consultation=true">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
