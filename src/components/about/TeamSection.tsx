export const TeamSection = () => {
  const team = [
    {
      name: "Elena Ross",
      role: "FOUNDER & CEO",
      color: "bg-pink-100",
      icon: "♀",
      iconColor: "text-pink-500",
    },
    {
      name: "Marc Chen",
      role: "HEAD OF DESIGN",
      color: "bg-blue-100",
      icon: "♂",
      iconColor: "text-blue-500",
    },
    {
      name: "Sarah Kim",
      role: "BRAND DIRECTOR",
      color: "bg-orange-100",
      icon: "♀",
      iconColor: "text-orange-500",
    },
  ];

  return (
    <div className="bg-card rounded-xl p-8 card-shadow h-full">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary text-xl">👤</span>
        </div>
        <h2 className="font-display text-xl font-semibold">The Team</h2>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {team.map((member) => (
          <div key={member.name} className="text-center">
            <div
              className={`w-16 h-16 mx-auto mb-3 rounded-full ${member.color} flex items-center justify-center`}
            >
              <span className={`text-2xl ${member.iconColor}`}>{member.icon}</span>
            </div>
            <h3 className="font-display font-semibold text-primary">{member.name}</h3>
            <p className="text-xs text-muted-foreground tracking-wide uppercase mt-1">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
