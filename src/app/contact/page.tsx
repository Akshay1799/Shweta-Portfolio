"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Briefcase, Calendar, CheckCircle2, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/ui/FadeIn';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  budget: z.string().min(1, { message: "Please select your budget range." }),
  projectType: z.string().min(1, { message: "Please select a project type." }),
  message: z.string().min(10, { message: "Message must contain at least 10 characters." }),
  timeline: z.string().min(1, { message: "Please select your preferred timeline." })
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      budget: '',
      projectType: '',
      message: '',
      timeline: ''
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to send inquiry. Please try again.');
      }

      setSubmittedData(data);
      setIsSubmitted(true);
      reset();

      setTimeout(() => {
        setIsSubmitted(false);
        setSubmittedData(null);
      }, 2000);
    } catch (error) {
      console.error('Contact form submission error:', error);
      alert('There was a problem sending your inquiry. Please try again later.');
    }
  };

  const projectTypes = [
    'Custom Web Application',
    'Landing Page Development',
    'AI Chatbot / Integration',
    'Admin Dashboard / CRM',
    'n8n Workflow Automation',
    'Full-Stack CRUD Setup',
    'Other / Consultation'
  ];

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
  ];

  const timelineRanges = [
    'Less than 2 weeks',
    '2 - 4 weeks',
    '1 - 2 months',
    '2+ months'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 dot-grid-bg">
      {/* 2-Column Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
        
        {/* Left Column: Headline and Connection Details */}
        <div className="lg:col-span-2 space-y-8">
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="w-12 h-[2px] bg-primary-accent" />
              <h1 className="text-4xl font-extrabold tracking-tight text-primary-text sm:text-5xl font-sans leading-tight">
                Let&apos;s Build Something Powerful Together
              </h1>
              <p className="text-base text-secondary-text leading-relaxed">
                Have an idea? Fill out the project intake specifications below, and let&apos;s turn it into a high-performance web app.
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.1}>
            <div className="bg-white border border-border-custom rounded-card p-6 shadow-card-resting space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary-text border-b border-border-custom pb-3">
                Connection Direct
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm text-secondary-text">
                  <Mail className="w-5 h-5 text-primary-accent shrink-0" />
                  <div>
                    <div className="font-bold text-primary-text">Email Address</div>
                    <a href="mailto:shwetaladne@gmail.com" className="hover:text-primary-accent transition-colors">
                      shwetaladne@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm text-secondary-text">
                  <Briefcase className="w-5 h-5 text-primary-accent shrink-0" />
                  <div>
                    <div className="font-bold text-primary-text">Availability</div>
                    <span>Open for freelance roles, projects, and consults.</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm text-secondary-text">
                  <Calendar className="w-5 h-5 text-primary-accent shrink-0" />
                  <div>
                    <div className="font-bold text-primary-text">Response Duration</div>
                    <span>Within 24 working hours.</span>
                  </div>
                </div>
              </div>

              {/* Guarantees Box */}
              <div className="bg-surface-raised p-4 rounded-card border border-border-custom space-y-2.5">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-primary-text">
                  What You Get Next:
                </h3>
                <ul className="text-xs text-secondary-text space-y-2">
                  <li className="flex items-start gap-1">
                    <span className="text-primary-accent font-bold">✔</span> Initial scoping brief within 24 hours.
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-primary-accent font-bold">✔</span> Free 30-minute introductory architecture call.
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-primary-accent font-bold">✔</span> Transparent milestone budgets.
                  </li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Intake Form Card */}
        <div className="lg:col-span-3">
          <FadeIn direction="right">
            <div className="bg-white border border-border-custom rounded-card p-6 md:p-10 shadow-card-resting">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          {...register('name')}
                          placeholder="Shweta Ladne"
                          className={`w-full text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 ${errors.name ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                        />
                        {errors.name && (
                          <p className="text-[11px] text-error-custom font-medium">{errors.name.message}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register('email')}
                          placeholder="you@company.com"
                          className={`w-full text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 ${errors.email ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                        />
                        {errors.email && (
                          <p className="text-[11px] text-error-custom font-medium">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Company */}
                      <div className="space-y-1.5">
                        <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Company (Optional)
                        </label>
                        <input
                          id="company"
                          type="text"
                          {...register('company')}
                          placeholder="Acme Corp"
                          className="w-full text-sm bg-surface-raised border border-border-custom hover:border-border-strong rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150"
                        />
                      </div>

                      {/* Project Type */}
                      <div className="space-y-1.5">
                        <label htmlFor="projectType" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Project Type *
                        </label>
                        <div className="relative">
                          <select
                            id="projectType"
                            {...register('projectType')}
                            className={`w-full appearance-none text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 cursor-pointer ${errors.projectType ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                          >
                            <option value="">Select project scope...</option>
                            {projectTypes.map((type) => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-secondary-text absolute right-4 top-3.5 pointer-events-none" />
                        </div>
                        {errors.projectType && (
                          <p className="text-[11px] text-error-custom font-medium">{errors.projectType.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Budget */}
                      <div className="space-y-1.5">
                        <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Project Budget *
                        </label>
                        <div className="relative">
                          <select
                            id="budget"
                            {...register('budget')}
                            className={`w-full appearance-none text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 cursor-pointer ${errors.budget ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                          >
                            <option value="">Select budget range...</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>{range}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-secondary-text absolute right-4 top-3.5 pointer-events-none" />
                        </div>
                        {errors.budget && (
                          <p className="text-[11px] text-error-custom font-medium">{errors.budget.message}</p>
                        )}
                      </div>

                      {/* Timeline */}
                      <div className="space-y-1.5">
                        <label htmlFor="timeline" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                          Preferred Timeline *
                        </label>
                        <div className="relative">
                          <select
                            id="timeline"
                            {...register('timeline')}
                            className={`w-full appearance-none text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 cursor-pointer ${errors.timeline ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                          >
                            <option value="">Select expected launch...</option>
                            {timelineRanges.map((range) => (
                              <option key={range} value={range}>{range}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-secondary-text absolute right-4 top-3.5 pointer-events-none" />
                        </div>
                        {errors.timeline && (
                          <p className="text-[11px] text-error-custom font-medium">{errors.timeline.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                        Message & Goals *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register('message')}
                        placeholder="Tell me about your product concept, business goals, and current bottlenecks..."
                        className={`w-full text-sm bg-surface-raised border rounded-button px-4 py-3 outline-none focus:bg-white focus:border-primary-accent focus:shadow-glow-amber transition-all duration-150 ${errors.message ? 'border-error-custom' : 'border-border-custom hover:border-border-strong'}`}
                      />
                      {errors.message && (
                        <p className="text-[11px] text-error-custom font-medium">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Submit */}
                    <div>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full text-sm py-3.5"
                      >
                        {isSubmitting ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 py-8"
                  >
                    <div className="inline-flex p-3 bg-success-custom/10 rounded-full border border-success-custom/20">
                      <CheckCircle2 className="w-12 h-12 text-success-custom animate-bounce" />
                    </div>
                    
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-primary-text font-sans">Project Inquiry Submitted!</h2>
                      <p className="text-sm text-secondary-text max-w-md mx-auto leading-relaxed">
                        Thank you, {submittedData?.name}. I have received your request and will review the specifications. Check your inbox at {submittedData?.email} for a confirmation.
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="bg-surface-raised border border-border-custom rounded-card p-6 text-left max-w-lg mx-auto text-xs space-y-2.5 shadow-card-resting">
                      <h3 className="font-bold text-primary-text uppercase tracking-wider mb-2 text-[10px] border-b border-border-custom pb-1.5">
                        Inquiry Specification Summary
                      </h3>
                      <div><span className="text-secondary-text font-medium">Name:</span> <span className="font-bold text-primary-text">{submittedData?.name}</span></div>
                      <div><span className="text-secondary-text font-medium">Email:</span> <span className="font-bold text-primary-text">{submittedData?.email}</span></div>
                      {submittedData?.company && (
                        <div><span className="text-secondary-text font-medium">Company:</span> <span className="font-bold text-primary-text">{submittedData?.company}</span></div>
                      )}
                      <div><span className="text-secondary-text font-medium">Project Type:</span> <span className="font-bold text-primary-text">{submittedData?.projectType}</span></div>
                      <div><span className="text-secondary-text font-medium">Budget Range:</span> <span className="font-bold text-primary-text">{submittedData?.budget}</span></div>
                      <div><span className="text-secondary-text font-medium">Timeline:</span> <span className="font-bold text-primary-text">{submittedData?.timeline}</span></div>
                      <div>
                        <span className="text-secondary-text font-medium block mb-1">Message:</span>
                        <p className="bg-white p-3 rounded border border-border-custom text-primary-text font-sans italic text-xs leading-relaxed">
                          &quot;{submittedData?.message}&quot;
                        </p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button variant="outline" size="sm" onClick={() => setIsSubmitted(false)}>
                        Submit Another Inquiry
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
