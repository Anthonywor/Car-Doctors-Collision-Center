import { useEffect, useState } from "react";
import { Link } from "wouter";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "Top 5 Most Common Types of Collision Damage",
      excerpt: "Learn about the most frequent types of collision damage we see at Car Doctors and how we repair them.",
      date: "December 10, 2025",
      category: "Repair Tips",
      slug: "common-collision-damage"
    },
    {
      id: 2,
      title: "What to Do Immediately After a Car Accident",
      excerpt: "A step-by-step guide to help you respond correctly after a collision and protect your vehicle.",
      date: "December 10, 2025",
      category: "Safety",
      slug: "after-accident-guide"
    },
    {
      id: 3,
      title: "Understanding Insurance Claims for Collision Repair",
      excerpt: "A step-by-step guide to filing auto body insurance claims in Florida, plus tips for getting quality repairs.",
      date: "December 10, 2025",
      category: "Insurance",
      slug: "insurance-claims"
    },
    {
      id: 4,
      title: "How to Maintain Your Vehicle's Paint After Repair",
      excerpt: "8 expert tips to protect your fresh paint job from Florida's intense sun, heat, and humidity.",
      date: "December 10, 2025",
      category: "Maintenance",
      slug: "paint-maintenance"
    },
    {
      id: 5,
      title: "The Benefits of Professional Collision Repair",
      excerpt: "10 reasons why certified shops outperform cheap alternatives—from OEM parts to lifetime warranties.",
      date: "December 10, 2025",
      category: "Industry Insights",
      slug: "professional-repair-benefits"
    },
    {
      id: 6,
      title: "Frame Damage: What You Need to Know",
      excerpt: "Hidden structural damage can compromise safety. Learn how we detect and repair frame issues.",
      date: "December 10, 2025",
      category: "Technical",
      slug: "frame-damage-guide"
    }
  ]);

  useEffect(() => {
    const stored = localStorage.getItem("carDoctorsData");
    if (stored) {
      const data = JSON.parse(stored);
      setBlogPosts(data.blogPosts || blogPosts);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <BlogHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-blog-title">
            Car Doctors Blog
          </h1>
          <p className="text-lg text-muted-foreground">
            Expert insights and tips on collision repair, vehicle maintenance, and industry news.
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
                    <span className="text-sm font-semibold text-primary">Read Article →</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 p-8 bg-muted rounded-lg text-center" data-testid="section-coming-soon">
          <h3 className="font-heading font-bold text-lg text-foreground mb-2">More Content Coming Soon</h3>
          <p className="text-muted-foreground">
            We regularly publish new articles about collision repair, maintenance tips, and industry updates. Check back often for the latest content.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
