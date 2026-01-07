import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Accessibility() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-8" data-testid="text-accessibility-title">
            Accessibility Statement
          </h1>
          <p className="text-muted-foreground mb-8">
            <strong>Last Updated:</strong> December 5, 2024
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Our Commitment</h2>
              <p className="text-muted-foreground leading-relaxed">
                Car Doctors Collision Center is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to ensure we provide equal access to all users.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Accessibility Standards</h2>
              <p className="text-muted-foreground leading-relaxed">
                We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. These guidelines explain how to make web content more accessible for people with disabilities and more user-friendly for everyone.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Measures We Take</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To ensure accessibility, we have implemented the following measures:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Alternative Text:</strong> We provide text alternatives for non-text content such as images</li>
                <li><strong>Keyboard Navigation:</strong> Our website can be navigated using a keyboard</li>
                <li><strong>Color Contrast:</strong> We maintain sufficient color contrast for text readability</li>
                <li><strong>Clear Structure:</strong> We use proper headings and semantic markup for clear content organization</li>
                <li><strong>Accessible Forms:</strong> Our contact form includes proper labels and error messages</li>
                <li><strong>Responsive Design:</strong> Our website adapts to different screen sizes and devices</li>
                <li><strong>Readable Fonts:</strong> We use clear, legible fonts with appropriate sizing</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Known Limitations</h2>
              <p className="text-muted-foreground leading-relaxed">
                While we strive to adhere to the accepted guidelines and standards for accessibility and usability, it is not always possible to do so in all areas of the website. We are actively working to increase the accessibility and usability of our website.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Alternative Ways to Access Our Services</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have difficulty accessing any part of our website, we offer alternative ways to get the information you need or request our services:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Call Us:</strong> (954) 907-2869 - Our team is available Monday-Friday 8:00 AM - 5:00 PM, Saturday 9:00 AM - 1:00 PM</li>
                <li><strong>Email Us:</strong> cardoctorscc@gmail.com - We typically respond within 2 hours during business hours</li>
                <li><strong>Visit Us:</strong> 204 Margate Court, Margate, FL 33063 - Our physical location is wheelchair accessible</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Feedback</h2>
              <p className="text-muted-foreground leading-relaxed">
                We welcome your feedback on the accessibility of our website. If you encounter accessibility barriers or have suggestions for improvement, please let us know:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-foreground font-semibold">Car Doctors Collision Center</p>
                <p className="text-muted-foreground">204 Margate Court, Margate, FL 33063</p>
                <p className="text-muted-foreground">Phone: (954) 907-2869</p>
                <p className="text-muted-foreground">Email: cardoctorscc@gmail.com</p>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We try to respond to accessibility feedback within 2 business days and will work with you to find a solution.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Ongoing Efforts</h2>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to ongoing accessibility improvements. Our efforts include regular reviews of our website content, testing with various assistive technologies, and staying informed about accessibility best practices and standards.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
