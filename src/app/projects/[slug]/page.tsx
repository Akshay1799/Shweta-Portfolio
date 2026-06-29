import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  ArrowLeft, 
  Cpu, 
  User, 
  Tag, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle,
  BarChart2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProjectCardImage } from '@/components/ui/ProjectCardImage';
import { PROJECTS } from '@/lib/constants';
import { getMetadata, getProjectSchema, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return getMetadata({
    title: `${project.name} Case Study`,
    description: project.shortDescription,
    path: `/projects/${slug}`
  });
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // JSON-LD Schemas
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Projects', item: '/projects' },
    { name: project.name, item: `/projects/${slug}` }
  ]);

  const projectSchema = getProjectSchema({
    name: project.name,
    description: project.shortDescription,
    image: `https://shwetaladne.com/images/project-${slug}.webp`,
    url: `https://shwetaladne.com/projects/${slug}`,
    category: project.category,
    skills: project.tags
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 dot-grid-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      {/* Back button */}
      <div>
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary-text hover:text-primary-text transition-colors">
          <ArrowLeft className="w-4 h-4 text-primary-accent" /> Back to Projects
        </Link>
      </div>

      {/* Title & Eyebrow */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-accent-soft text-accent-hover px-3 py-1 rounded-badge text-xs font-semibold">
            {project.category}
          </span>
          <span className="text-xs text-muted-text font-bold uppercase tracking-wider">Case Study</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-primary-text font-serif leading-tight">
          {project.name}
        </h1>
        
        <p className="text-lg text-secondary-text max-w-4xl leading-relaxed">
          {project.shortDescription}
        </p>
      </div>

      {/* Mockup visualization */}
      <div className="border border-border-custom rounded-card overflow-hidden shadow-card-resting">
        <ProjectCardImage slug={project.slug} className="h-64 sm:h-96" />
      </div>

      {/* Editorial layout with wide left margin containing vertical amber rule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
        
        {/* Main Content Area (Editorial block with left amber rule) */}
        <div className="lg:col-span-2 border-l-2 border-primary-accent pl-8 space-y-12">
          
          {/* Section: Business Problem */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-primary-text flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary-accent" /> Business Problem
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              {project.problem}
            </p>
          </section>

          {/* Section: Solution */}
          <section className="space-y-3 border-t border-border-custom pt-8">
            <h2 className="text-xl font-bold text-primary-text flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary-accent" /> My Solution
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              {project.solution}
            </p>
          </section>

          {/* Section: Architecture */}
          <section className="space-y-3 border-t border-border-custom pt-8">
            <h2 className="text-xl font-bold text-primary-text flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary-accent" /> Systems Architecture
            </h2>
            <p className="text-xs text-secondary-text leading-relaxed font-mono bg-white p-4 rounded-card border border-border-custom shadow-card-resting">
              {project.architecture}
            </p>
          </section>

          {/* Section: Challenges */}
          <section className="space-y-4 border-t border-border-custom pt-8">
            <h2 className="text-xl font-bold text-primary-text flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary-accent" /> Engineering Challenges & Solves
            </h2>
            <ul className="space-y-3">
              {project.challenges.map((challenge, idx) => (
                <li key={idx} className="text-sm text-secondary-text bg-white p-4 rounded-card border border-border-custom shadow-card-resting leading-relaxed">
                  {challenge}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar Specifications & Stats */}
        <div className="space-y-8">
          {/* Specifications */}
          <div className="bg-white border border-border-custom rounded-card p-6 shadow-card-resting space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary-text border-b border-border-custom pb-3">
              Specifications
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-secondary-text flex items-center gap-1.5"><User className="w-4 h-4 text-primary-accent" /> My Role</span>
                <span className="font-bold text-primary-text">{project.role}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary-text flex items-center gap-1.5"><Tag className="w-4 h-4 text-primary-accent" /> Category</span>
                <span className="font-bold text-primary-text">{project.category}</span>
              </div>
            </div>

            {/* Technologies list */}
            <div className="space-y-3 pt-2 border-t border-border-custom">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-text">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-mono text-secondary-text bg-surface-raised border border-border-custom px-2 py-0.5 rounded-badge">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Outcome Stats (Large numbers + label below) */}
          <div className="bg-white border border-border-custom rounded-card p-6 shadow-card-resting space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary-text flex items-center gap-1.5 border-b border-border-custom pb-3">
              <BarChart2 className="w-4 h-4 text-primary-accent" /> Project Metrics
            </h3>
            
            <div className="space-y-6">
              {project.results.map((result, idx) => {
                // Parse metrics: try to split score metrics from labels
                const splitIndex = result.indexOf(' ');
                const hasValue = splitIndex > 0 && (result.match(/[0-9%]/) || result.startsWith('Sub-') || result.startsWith('Near-') || result.startsWith('Zero') || result.startsWith('60FPS'));
                const value = hasValue ? result.substring(0, splitIndex) : "✔";
                const label = hasValue ? result.substring(splitIndex + 1) : result;
                
                return (
                  <div key={idx} className="space-y-1">
                    <div className="text-3xl font-extrabold text-primary-accent font-mono leading-none">
                      {value}
                    </div>
                    <div className="text-xs text-secondary-text font-medium leading-tight">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Next actions */}
      <div className="border-t border-border-custom pt-8 flex justify-between items-center gap-4">
        <Link href="/projects">
          <Button variant="outline">
            Back to Case Studies
          </Button>
        </Link>
        <Link href="/contact">
          <Button variant="primary">
            Build Similar Product
          </Button>
        </Link>
      </div>
    </div>
  );
}
