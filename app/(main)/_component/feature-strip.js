import { Palette, ShieldCheck, UsersRound, Zap } from "lucide-react";

const FEATURES = [
  {
    title: "Fast & Modern",
    description: "Blazing-fast performance built with Next.js.",
    icon: Zap,
  },
  {
    title: "Secure & Reliable",
    description: "Your data stays protected with secure authentication.",
    icon: ShieldCheck,
  },
  {
    title: "Active Community",
    description: "Share ideas and connect with fellow readers and writers.",
    icon: UsersRound,
  },
  {
    title: "Beautiful Design",
    description: "A clean, distraction-free reading experience.",
    icon: Palette,
  },
];

export default function FeatureStrip() {
  return (
    <section className="feature-strip" aria-label="Platform highlights">
      <ul className="feature-strip__list">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <li className="feature-item" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={2.2} />
              </span>
              <div>
                <h2 className="feature-title">{feature.title}</h2>
                <p className="feature-text">{feature.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
