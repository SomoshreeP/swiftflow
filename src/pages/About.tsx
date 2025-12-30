import { Layout } from "@/components/layout/Layout";
import { MissionSection } from "@/components/about/MissionSection";
import { JourneySection } from "@/components/about/JourneySection";
import { TeamSection } from "@/components/about/TeamSection";
import { SustainabilitySection } from "@/components/about/SustainabilitySection";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-20 text-center">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl font-semibold mb-4 animate-fade-in opacity-0">
              About StyleFlow
            </h1>
            <p className="text-muted-foreground text-lg animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
              We are redefining the intersection of modern aesthetics and sustainable living, creating a seamless flow between style and conscience.
            </p>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-12 bg-secondary/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
              <MissionSection />
            </div>

            {/* Journey */}
            <div className="animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
              <JourneySection />
            </div>

            {/* Team */}
            <div className="animate-fade-in opacity-0" style={{ animationDelay: "0.4s" }}>
              <TeamSection />
            </div>

            {/* Sustainability */}
            <div className="animate-fade-in opacity-0" style={{ animationDelay: "0.5s" }}>
              <SustainabilitySection />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="bg-primary rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Join the Movement
            </h2>
            <p className="max-w-lg mx-auto mb-8 opacity-90">
              Be part of a community that values style, sustainability, and self-expression.
            </p>
            <button className="bg-background text-foreground px-8 py-3 rounded-md font-semibold tracking-wide uppercase text-sm hover:bg-background/90 transition-colors">
              Explore Collection
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
