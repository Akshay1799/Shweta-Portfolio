"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/constants';
import { FadeIn } from '@/components/ui/FadeIn';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All', 'React', 'Next.js', 'Node.js', 'AI', 'Automation', 'Performance', 'SEO', 'Web Development'
  ];

  const filteredPosts = activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Intro Header */}
      <FadeIn>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-text sm:text-5xl">
            Technical Blog
          </h1>
          <p className="text-lg text-secondary-text leading-relaxed">
            Read my insights and guides on React, Next.js performance, Node.js APIs, OpenAI integrations, and workflow automation.
          </p>
        </div>
      </FadeIn>

      {/* Category filters */}
      <FadeIn delay={0.1}>
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border-custom pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all duration-200 ${activeCategory === category ? 'bg-primary-accent border-primary-accent text-white shadow-sm shadow-blue-500/25' : 'bg-white border-border-custom text-secondary-text hover:text-primary-text'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Blog Cards Grid */}
      <div className="min-h-[400px]">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={post.slug}
                className="group bg-white border border-border-custom rounded-large p-6 card-shadow hover:card-shadow-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Category and specs */}
                  <div className="flex items-center justify-between text-xs text-secondary-text">
                    <span className="bg-secondary-accent/10 text-secondary-accent px-2.5 py-0.5 rounded-full font-semibold">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-primary-text group-hover:text-primary-accent transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-secondary-text leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-border-custom/50 mt-6 flex items-center justify-between">
                  <span className="text-[11px] text-secondary-text flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                  
                  <Link href={`/blog/${post.slug}`}>
                    <span className="text-xs font-semibold text-primary-accent group-hover:text-blue-700 transition-colors flex items-center gap-1">
                      Read Post <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20 text-secondary-text text-sm">
            No blog posts found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
