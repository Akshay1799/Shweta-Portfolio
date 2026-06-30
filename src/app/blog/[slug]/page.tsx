import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BLOG_POSTS } from '@/lib/constants';
import { getMetadata, getArticleSchema, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((bp) => bp.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return getMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${slug}`
  });
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((bp) => bp.slug === slug);

  if (!post) {
    notFound();
  }

  // JSON-LD Schemas
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Blog', item: '/blog' },
    { name: post.title, item: `/blog/${slug}` }
  ]);

  const articleSchema = getArticleSchema({
    title: post.title,
    description: post.summary,
    date: post.date,
    url: `https://shwetaladne.com/blog/${slug}`,
    image: `https://shwetaladne.com/images/blog-${slug}.webp` // placeholder
  });

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="w-full space-y-8 text-left">
        {/* Back navigation */}
        <div>
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-secondary-text hover:text-primary-text transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>

        {/* Blog Header */}
        <div className="space-y-6 border-b border-border-custom pb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs text-secondary-text">
            <span className="bg-secondary-accent/10 text-secondary-accent px-2.5 py-0.5 rounded-full font-semibold">
              {post.category}
            </span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-primary-text leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-secondary-text leading-relaxed italic">
            {post.summary}
          </p>
        </div>

        {/* Blog Content Body */}
        {/* Since the content uses Markdown formatting, we can map it to semantic classes */}
        <div className="bg-white border border-border-custom rounded-large p-6 md:p-10 card-shadow">
          <div className="prose prose-slate max-w-none text-sm text-primary-text leading-relaxed space-y-6">
            {post.content.split('\n\n').map((block, index) => {
              // Heading 3 parsing
              if (block.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-lg font-bold text-primary-text pt-4 border-b border-border-custom/50 pb-2">
                    {block.replace('### ', '')}
                  </h3>
                );
              }
              // Code block parsing
              if (block.startsWith('```')) {
                const code = block.replace(/```/g, '').trim();
                return (
                  <pre key={index} className="bg-slate-900 text-white rounded-medium p-4 text-xs overflow-x-auto leading-relaxed border border-white/5">
                    <code>{code}</code>
                  </pre>
                );
              }
              // Bullet list parsing
              if (block.startsWith('- ')) {
                const items = block.split('\n').map(item => item.replace('- ', '').trim());
                return (
                  <ul key={index} className="list-disc pl-5 space-y-2">
                    {items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              }
              // Standard paragraph parsing
              return (
                <p key={index}>
                  {block}
                </p>
              );
            })}
          </div>
        </div>

        {/* Share / Next CTA */}
        <div className="border-t border-border-custom pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-text">
          <span>Thank you for reading Shweta Ladne&apos;s Technical Blog.</span>
          
          <div className="flex items-center gap-3">
            <Link href="/contact">
              <Button variant="primary" size="sm">
                Work With Me
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
