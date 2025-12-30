import { ArrowRight } from "lucide-react";

export const MissionSection = () => {
  return (
    <div className="bg-card rounded-xl p-8 card-shadow h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary text-xl">✦</span>
        </div>
        <h2 className="font-display text-xl font-semibold">Our Mission</h2>
      </div>

      <div className="space-y-6">
        <span className="text-primary text-5xl leading-none font-display">"</span>
        <p className="text-lg text-muted-foreground leading-relaxed -mt-4">
          To empower <span className="text-primary font-medium">individuality</span> through fashion that respects the planet. We believe style should flow naturally, without compromising the future.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-primary font-medium tracking-wide text-sm uppercase hover:gap-3 transition-all"
        >
          Read Manifesto
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};
