export const JourneySection = () => {
  const milestones = [
    {
      year: "2021",
      title: "Launched in NYC with a vision for sustainable streetwear.",
    },
    {
      year: "2022",
      title: "Expanded globally, reaching customers in 50+ countries.",
    },
    {
      year: "2023",
      title: "Awarded 'Best Eco Brand' by Fashion Weekly.",
    },
  ];

  return (
    <div className="bg-card rounded-xl p-8 card-shadow h-full">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary text-xl">◎</span>
        </div>
        <h2 className="font-display text-xl font-semibold">Our Journey</h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
        
        <div className="grid grid-cols-3 gap-4">
          {milestones.map((milestone, index) => (
            <div key={milestone.year} className="relative text-center">
              {/* Timeline dot */}
              <div className="w-8 h-8 mx-auto mb-4 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center z-10 relative">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary mb-2">
                {milestone.year}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {milestone.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
