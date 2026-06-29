"use client";

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  const baseStyle = "inline-flex items-center justify-center font-medium rounded-button transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary-accent/40 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary-accent text-white hover:bg-accent-hover active:bg-accent-hover/95 shadow-card-resting hover:shadow-glow-amber shimmer-btn",
    secondary: "bg-slate-dark text-white hover:bg-slate-mid active:bg-slate-mid/95 shadow-card-resting shimmer-btn",
    outline: "border border-border-custom bg-transparent text-primary-text hover:bg-surface-raised active:bg-border-custom",
    text: "bg-transparent text-primary-text hover:bg-surface-raised active:bg-border-custom"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <motion.button
      whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className={cn(baseStyle, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};
