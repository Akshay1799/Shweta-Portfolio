"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProjectCardImage } from '@/components/ui/ProjectCardImage';
import { FadeIn } from '@/components/ui/FadeIn';
import { PROJECTS } from '@/lib/constants';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'AI', 'Full-Stack', 'Backend', 'Frontend'];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 dot-grid-bg">
      {/* Intro header */}
      <FadeIn>
        <div className="max-w-3xl space-y-4">
          <div className="w-12 h-[2px] bg-primary-accent" />
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-text sm:text-5xl font-sans">
            Featured Projects
          </h1>
          <p className="text-lg text-secondary-text leading-relaxed">
            Explore case studies of software products I have built, demonstrating full-stack engineering, secure APIs, and AI integrations.
          </p>
        </div>
      </FadeIn>

      {/* Filter controls */}
      <FadeIn delay={0.1}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-custom pb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-secondary-text uppercase tracking-wider">
            <Filter className="w-4 h-4 text-primary-accent" /> Filter by Category
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all duration-150 ${activeFilter === category ? 'bg-primary-accent border-primary-accent text-white shadow-sm shadow-amber-500/20' : 'bg-white border-border-custom text-secondary-text hover:text-primary-text'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Grid container with animation */}
      <div className="min-h-[400px]">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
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

                  <h2 className="text-xl font-bold text-primary-text group-hover:text-primary-accent transition-colors">
                    {project.name}
                  </h2>

                  <p className="text-xs text-secondary-text line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-sans text-secondary-text bg-surface-raised border border-border-custom px-1.5 py-0.5 rounded-badge">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 mt-auto">
                    <Link href={`/projects/${project.slug}`} className="w-full">
                      <Button variant="outline" size="sm" className="w-full text-xs font-semibold">
                        Read Case Study
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-secondary-text text-sm">
            No projects found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
