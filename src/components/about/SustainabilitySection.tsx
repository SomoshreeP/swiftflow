import { Recycle, Leaf, Droplets } from "lucide-react";

export const SustainabilitySection = () => {
  const features = [
    {
      icon: Recycle,
      title: "Circular Production",
      description: "We use 100% recycled materials and operate a zero-waste manufacturing process.",
    },
    {
      icon: Leaf,
      title: "Ethical Sourcing",
      description: "Partnering exclusively with certified organic farms to ensure fair trade practices.",
    },
    {
      icon: Droplets,
      title: "Water Conservation",
      description: "Our dyeing technology uses 90% less water than traditional industry methods.",
    },
  ];

  return (
    <div className="bg-card rounded-xl p-8 card-shadow h-full">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Leaf className="h-5 w-5 text-primary" />
        </div>
        <h2 className="font-display text-xl font-semibold">Sustainability</h2>
      </div>

      <div className="space-y-6">
        {features.map((feature) => (
          <div key={feature.title} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <feature.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold mb-1">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
