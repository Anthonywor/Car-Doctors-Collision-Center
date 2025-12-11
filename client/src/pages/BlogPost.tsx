import { useParams, Link } from "wouter";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const blogContent: Record<string, {
  title: string;
  date: string;
  category: string;
  content: JSX.Element;
}> = {
  "common-collision-damage": {
    title: "Top 5 Most Common Types of Collision Damage",
    date: "November 30, 2024",
    category: "Repair Tips",
    content: (
      <>
        <p className="text-lg text-muted-foreground mb-6">
          If you've recently been in an accident in Margate or anywhere in South Florida, you're not alone. At Car Doctors Collision Repair Center, we see hundreds of vehicles each year come through our shop with all kinds of damage. From light scratches to full frame repairs, our certified team handles it all.
        </p>
        <p className="mb-6">
          In this post, we'll break down the top five most common types of collision damage we repair at our Margate body shop—and what to expect when it happens to your car.
        </p>
        <p className="mb-8">
          Whether it happened on 441 near Coconut Creek or pulling out of a parking lot in Coral Springs, we've got you covered.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">1. Front-End Damage</h2>
        <h3 className="font-semibold text-lg mb-2">Why it happens:</h3>
        <p className="mb-4">
          Front-end collisions are the most common type of accident, usually caused by rear-ending another vehicle or hitting an object (like a pole, fence, or another car). These often occur at stoplights or during heavy traffic on roads like Atlantic Blvd or State Road 7.
        </p>
        <h3 className="font-semibold text-lg mb-2">What gets damaged:</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Bumper</li>
          <li>Grille</li>
          <li>Headlights</li>
          <li>Radiator</li>
          <li>Hood</li>
        </ul>
        <h3 className="font-semibold text-lg mb-2">How we repair it:</h3>
        <p className="mb-4">
          We assess both the cosmetic and structural damage, replace damaged panels, and check alignment. If airbags deployed, we inspect the entire safety restraint system. OEM parts are used for replacements, ensuring your car stays factory-grade.
        </p>
        <p className="mb-8 p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
          <strong>Pro tip:</strong> Always check for hidden damage—what looks like a scratched bumper could mean bent frame rails underneath.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">2. Rear-End Damage</h2>
        <h3 className="font-semibold text-lg mb-2">Why it happens:</h3>
        <p className="mb-4">
          This is the second most common type of accident, especially during rush hour on roads like Sample Road or near Coral Springs High School. Rear-end damage can be minor—or it can push your trunk in like a crushed soda can.
        </p>
        <h3 className="font-semibold text-lg mb-2">What gets damaged:</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Trunk</li>
          <li>Rear bumper</li>
          <li>Taillights</li>
          <li>Quarter panels</li>
          <li>Exhaust system</li>
        </ul>
        <h3 className="font-semibold text-lg mb-2">How we repair it:</h3>
        <p className="mb-8">
          We use precision tools to pull panels back into place, or replace them if necessary. Our paint-matching system blends repairs seamlessly with your original factory finish.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">3. Frame Damage</h2>
        <h3 className="font-semibold text-lg mb-2">Why it happens:</h3>
        <p className="mb-4">
          Major collisions—like those from a side-impact at an intersection—can cause misalignment or bending of your car's frame. This can affect everything from wheel alignment to the way your doors close.
        </p>
        <h3 className="font-semibold text-lg mb-2">What gets damaged:</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Structural frame</li>
          <li>Suspension</li>
          <li>Crossmembers</li>
        </ul>
        <h3 className="font-semibold text-lg mb-2">How we repair it:</h3>
        <p className="mb-4">
          At Car Doctors, we use computerized frame measuring systems to identify damage down to the millimeter. Our technicians then straighten the frame using hydraulics and measure again until it's 100% back to spec.
        </p>
        <p className="mb-8 p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
          <strong>Fun fact:</strong> A misaligned frame can shorten your tire lifespan and reduce fuel economy. Get it fixed fast.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">4. Paint Scratches and Surface Damage</h2>
        <h3 className="font-semibold text-lg mb-2">Why it happens:</h3>
        <p className="mb-4">
          Even minor accidents—like side-swiping a pole in a Margate shopping center—can leave unsightly scratches and scuffs. Paint damage is more than cosmetic. If untreated, it can lead to rust and corrosion, especially in South Florida's humid climate.
        </p>
        <h3 className="font-semibold text-lg mb-2">What gets damaged:</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Clear coat</li>
          <li>Base paint layer</li>
          <li>Metal panels underneath</li>
        </ul>
        <h3 className="font-semibold text-lg mb-2">How we repair it:</h3>
        <p className="mb-8">
          We sand, prime, and repaint affected areas using factory-matched paint codes. For deeper scratches, we may fill and resurface the panel before painting. Our goal is a finish that looks like it just rolled out of the dealership.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">5. Glass and Light Damage</h2>
        <h3 className="font-semibold text-lg mb-2">Why it happens:</h3>
        <p className="mb-4">
          A cracked windshield, shattered headlight, or broken taillight often results from debris or direct impact during a crash.
        </p>
        <h3 className="font-semibold text-lg mb-2">What gets damaged:</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Windshield</li>
          <li>Side windows</li>
          <li>Headlights/taillights</li>
          <li>Mirrors</li>
        </ul>
        <h3 className="font-semibold text-lg mb-2">How we repair it:</h3>
        <p className="mb-8">
          We replace broken glass and test all lights for function. For headlights, we also offer restoration options if lenses are fogged or oxidized. Visibility is safety—we never cut corners on lighting.
        </p>

        <h2 className="font-heading font-bold text-2xl mb-4">Why Local Matters</h2>
        <p className="mb-8">
          As a locally owned shop in Margate, we understand the unique driving conditions of South Florida—from sudden rainstorms to congested intersections. That's why we tailor every repair to the real-world needs of our neighbors in Margate, Coral Springs, Coconut Creek, and Tamarac.
        </p>
        <p className="mb-8">
          You don't have to drive far. You don't have to wait weeks. You don't have to guess what's wrong with your car. We're right here, ready to help.
        </p>

        <div className="p-6 bg-muted rounded-lg text-center">
          <h3 className="font-heading font-bold text-xl mb-2">Need Collision Damage Repair in Margate?</h3>
          <p className="mb-4">If you've experienced any of the above, don't wait.</p>
          <p className="mb-4">
            Call Car Doctors Collision Repair Center today or schedule a free estimate online.
            Let us bring your car back to life—with expert repair, fast turnaround, and friendly service.
          </p>
          <p className="text-sm text-muted-foreground">Serving Margate, Coral Springs, and all of South Florida.</p>
        </div>
      </>
    )
  },
  "after-accident-guide": {
    title: "What to Do Immediately After a Car Accident",
    date: "November 25, 2024",
    category: "Safety",
    content: (
      <p className="text-lg text-muted-foreground">Full article coming soon. Check back for a complete step-by-step guide on what to do after a collision.</p>
    )
  },
  "insurance-claims": {
    title: "Understanding Insurance Claims for Collision Repair",
    date: "November 20, 2024",
    category: "Insurance",
    content: (
      <p className="text-lg text-muted-foreground">Full article coming soon. We'll explain the insurance claims process and how we work with your provider.</p>
    )
  },
  "paint-maintenance": {
    title: "How to Maintain Your Vehicle's Paint After Repair",
    date: "November 15, 2024",
    category: "Maintenance",
    content: (
      <p className="text-lg text-muted-foreground">Full article coming soon. Learn how to protect your paint finish in Florida's harsh sun and humidity.</p>
    )
  },
  "professional-repair-benefits": {
    title: "The Benefits of Professional Collision Repair",
    date: "November 10, 2024",
    category: "Industry Insights",
    content: (
      <p className="text-lg text-muted-foreground">Full article coming soon. Discover why professional repair makes a difference for your vehicle.</p>
    )
  },
  "frame-damage-guide": {
    title: "Frame Damage: What You Need to Know",
    date: "November 5, 2024",
    category: "Technical",
    content: (
      <p className="text-lg text-muted-foreground">Full article coming soon. We'll cover frame damage detection, repair methods, and why it matters.</p>
    )
  }
};

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  const post = blogContent[slug];

  if (!post) {
    return (
      <div className="min-h-screen">
        <BlogHeader />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="font-heading font-bold text-3xl mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <BlogHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/blog">
          <Button variant="ghost" className="mb-6" data-testid="button-back-blog">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </Link>

        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-muted-foreground" data-testid="text-post-date">{post.date}</span>
              <Badge variant="outline" data-testid="badge-post-category">{post.category}</Badge>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground" data-testid="text-post-title">
              {post.title}
            </h1>
          </header>

          <div className="prose prose-lg max-w-none" data-testid="content-post-body">
            {post.content}
          </div>
        </article>

        <div className="mt-12 pt-8 border-t">
          <Link href="/blog">
            <Button variant="outline" data-testid="button-more-articles">
              <ArrowLeft className="w-4 h-4 mr-2" />
              More Articles
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
