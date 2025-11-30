import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-about-title">
            About Car Doctors Collision Center
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn about our story, mission, and commitment to excellence in collision repair.
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-8">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-owner-story">
              Our Owner's Story
            </h2>
            <div className="space-y-4 text-foreground/90">
              <p>
                Write your compelling story here. Share where you're from, how you got started in the collision repair business, 
                and what inspired you to open Car Doctors Collision Center. This is a great place to build trust with potential customers 
                by sharing your personal journey and passion for quality auto body repair work.
              </p>
              <p>
                Include details about your background, your journey into the industry, and the key moments that shaped your business vision.
              </p>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-why-collision">
              Why Collision Repair?
            </h2>
            <div className="space-y-4 text-foreground/90">
              <p>
                Share your passion for collision repair work. What drew you to this profession? What do you love about helping customers 
                restore their vehicles to like-new condition? Tell your customers what makes collision repair meaningful to you.
              </p>
              <p>
                Explain your philosophy on quality workmanship, attention to detail, and customer satisfaction. This helps customers 
                understand your commitment to their vehicles.
              </p>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-our-mission">
              Our Mission
            </h2>
            <div className="space-y-4 text-foreground/90">
              <p>
                At Car Doctors Collision Center, our mission is to provide exceptional collision repair services with integrity, 
                quality craftsmanship, and outstanding customer service. We're dedicated to restoring your vehicle and your peace of mind.
              </p>
              <p>
                Every vehicle that comes through our doors receives our full attention and expertise. We use state-of-the-art equipment 
                and techniques to ensure your vehicle is repaired to the highest standards.
              </p>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-our-values">
              Our Values
            </h2>
            <ul className="space-y-3 text-foreground/90">
              <li className="flex items-start gap-3">
                <span className="font-semibold text-primary mt-1">•</span>
                <div>
                  <p className="font-semibold text-foreground">Integrity</p>
                  <p>We stand behind our work and are honest with our customers about what's needed.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-primary mt-1">•</span>
                <div>
                  <p className="font-semibold text-foreground">Quality</p>
                  <p>We use premium materials and techniques to ensure every repair is done right.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-primary mt-1">•</span>
                <div>
                  <p className="font-semibold text-foreground">Customer Service</p>
                  <p>Your satisfaction is our priority. We communicate clearly and keep you informed every step of the way.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-primary mt-1">•</span>
                <div>
                  <p className="font-semibold text-foreground">Experience</p>
                  <p>With over 20 years in the industry, we have the expertise to handle any collision repair.</p>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
