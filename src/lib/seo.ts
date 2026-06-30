import { Metadata } from 'next';

export const siteConfig = {
  title: "Shweta Ladne | Premium Full Stack Software Engineer & AI Solutions",
  description: "I build scalable web applications, custom software, AI-powered solutions, admin dashboards, automation workflows, and modern digital experiences that help businesses grow.",
  url: "https://shwetaladne.com",
  ogImage: "https://shwetaladne.com/og-image.webp",
  author: "Shweta Ladne",
  keywords: [
    "Full Stack Developer", "React Developer", "Next.js Developer", "Node.js Developer",
    "Frontend Developer", "Backend Developer", "AI Developer", "OpenAI Integration",
    "Chatbot Development", "Dashboard Development", "Landing Page Development",
    "Admin Panel Development", "API Integration", "Automation Developer",
    "Freelance Software Engineer", "Responsive Website Developer"
  ]
};

export function getMetadata(options?: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const title = options?.title 
    ? `${options.title} | Shweta Ladne` 
    : siteConfig.title;
  const description = options?.description || siteConfig.description;
  const canonicalUrl = `${siteConfig.url}${options?.path || ''}`;
  const ogImage = options?.ogImage || siteConfig.ogImage;

  return {
    title,
    description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.title,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: '@shwetaladne',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Shweta Ladne",
    "url": "https://shwetaladne.com",
    "jobTitle": "Full Stack Software Engineer & AI Developer",
    "sameAs": [
      "https://github.com/shweta155",
      "https://www.linkedin.com/in/shweta-ladne/"
    ],
    "description": "Full Stack Software Engineer specializing in Next.js, Node.js, AI Solutions, and business workflow automations."
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Shweta Ladne Portfolio",
    "url": "https://shwetaladne.com",
    "logo": "https://shwetaladne.com/logo.webp",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "shwetaladne@gmail.com"
    }
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${siteConfig.url}${item.item}`
    }))
  };
}

export function getProjectSchema(project: {
  name: string;
  description: string;
  image: string;
  url: string;
  category: string;
  skills: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.name,
    "description": project.description,
    "image": project.image,
    "url": project.url,
    "genre": project.category,
    "creator": {
      "@type": "Person",
      "name": "Shweta Ladne"
    },
    "keywords": project.skills.join(", ")
  };
}

export function getArticleSchema(post: {
  title: string;
  description: string;
  date: string;
  url: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": post.title,
    "description": post.description,
    "image": post.image,
    "datePublished": post.date,
    "url": post.url,
    "author": {
      "@type": "Person",
      "name": "Shweta Ladne"
    }
  };
}
