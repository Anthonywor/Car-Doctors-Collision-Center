import { useEffect, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/language-context";
import { blogPageContent } from "@/lib/translations";

const blogSlugs = [
  "choose-right-body-shop",
  "hidden-damage-fender-bender",
  "florida-weather-paint-protection",
  "common-collision-damage",
  "after-accident-guide",
  "insurance-claims",
  "paint-maintenance",
  "professional-repair-benefits",
  "frame-damage-guide"
];

export default function Blog() {
  const { language } = useLanguage();
  const content = blogPageContent[language];

  const blogDates = language === 'en' 
    ? ["April 11, 2026", "March 1, 2026", "February 1, 2026", "December 10, 2025", "December 10, 2025", "December 10, 2025", "December 10, 2025", "December 10, 2025", "December 10, 2025"]
    : ["11 de Abril, 2026", "1 de Marzo, 2026", "1 de Febrero, 2026", "10 de Diciembre, 2025", "10 de Diciembre, 2025", "10 de Diciembre, 2025", "10 de Diciembre, 2025", "10 de Diciembre, 2025", "10 de Diciembre, 2025"];

  const blogPosts = content.posts.map((post, index) => ({
    id: index + 1,
    title: post.title,
    excerpt: post.excerpt,
    date: blogDates[index] || blogDates[blogDates.length - 1],
    category: post.category,
    slug: blogSlugs[index]
  }));

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-blog-title">
            {content.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {content.subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <Card className="p-6 hover-elevate cursor-pointer" data-testid={`card-blog-${post.id}`}>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h2 className="font-heading font-bold text-xl text-foreground mb-2" data-testid={`text-blog-title-${post.id}`}>
                        {post.title}
                      </h2>
                      <p className="text-foreground/80 mb-4" data-testid={`text-blog-excerpt-${post.id}`}>
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground" data-testid={`text-blog-date-${post.id}`}>
                        {post.date}
                      </span>
                      <Badge variant="outline" data-testid={`badge-blog-category-${post.id}`}>
                        {post.category}
                      </Badge>
                    </div>
                    <span className="text-sm font-semibold text-primary">{content.readArticle} →</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 p-8 bg-muted rounded-lg text-center" data-testid="section-coming-soon">
          <h3 className="font-heading font-bold text-lg text-foreground mb-2">{content.comingSoon}</h3>
          <p className="text-muted-foreground">
            {content.comingSoonText}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
