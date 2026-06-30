import React from 'react';
import { 
  Laptop, 
  Target, 
  Code, 
  Database, 
  LayoutDashboard, 
  Boxes, 
  Webhook, 
  Cpu, 
  GitFork, 
  LifeBuoy
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { SERVICES } from '@/lib/constants';
import { FadeIn } from '@/components/ui/FadeIn';

export const metadata = {
  title: "Services I Offer | Custom Web Apps & AI integrations",
  description: "Helping startups, businesses, and organizations build modern, scalable, and high-performance digital solutions.",
};

const iconMap: Record<string, React.ReactNode> = {
  "custom-web-dev": <Laptop className="w-6 h-6 text-primary-accent" />,
  "landing-pages": <Target className="w-6 h-6 text-primary-accent" />,
  "frontend-dev": <Code className="w-6 h-6 text-primary-accent" />,
  "backend-dev": <Database className="w-6 h-6 text-primary-accent" />,
  "dashboards": <LayoutDashboard className="w-6 h-6 text-primary-accent" />,
  "crud-apps": <Boxes className="w-6 h-6 text-primary-accent" />,
  "api-integrations": <Webhook className="w-6 h-6 text-primary-accent" />,
  "ai-solutions": <Cpu className="w-6 h-6 text-primary-accent" />,
  "automation": <GitFork className="w-6 h-6 text-primary-accent" />,
  "maintenance": <LifeBuoy className="w-6 h-6 text-primary-accent" />
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20 dot-grid-bg">
      {/* Intro Header */}
      <FadeIn>
        <div className="max-w-3xl space-y-4">
          <div className="w-12 h-[2px] bg-primary-accent" />
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-text sm:text-5xl font-sans">
            Services I Offer
          </h1>
          <p className="text-lg text-secondary-text leading-relaxed">
            Helping startups, businesses, and organizations build modern, scalable, and high-performance digital solutions.
          </p>
        </div>
      </FadeIn>

      {/* Services Grid */}
      <FadeIn delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="bg-white border border-border-custom p-6 rounded-card shadow-card-resting hover:shadow-card-hover hover:border-l-4 hover:border-l-primary-accent transition-all duration-150 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="inline-flex p-3 bg-surface-raised border border-border-custom rounded-card">
                  {iconMap[service.id] || <Code className="w-6 h-6 text-primary-accent" />}
                </div>
                
                <h2 className="text-xl font-bold text-primary-text">
                  {service.title}
                </h2>
                
                <p className="text-sm text-secondary-text leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features Checklist */}
                <ul className="space-y-2 pt-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-xs text-primary-text">
                      <span className="w-1.5 h-1.5 bg-primary-accent rounded-full shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Bottom Conversion Section */}
      <FadeIn>
        <div className="bg-slate-dark text-white p-8 md:p-12 rounded-card text-center space-y-6 relative overflow-hidden shadow-card-resting">
          <h2 className="text-2xl font-bold font-sans">Need a Custom Technology Stack?</h2>
          <p className="text-sm text-muted-text max-w-xl mx-auto leading-relaxed">
            I adapt layouts, frameworks, databases, and microservices to match your exact corporate or development environment requirements.
          </p>
          <div className="pt-2">
            <Link href="/contact">
              <Button
                variant="primary"
                size="lg"
                type="button"
                className="relative z-10 !bg-white !text-slate-900 hover:!bg-stone-100 active:!bg-stone-200 font-semibold shadow-sm"
              >
                Discuss Your Requirements
              </Button>
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
