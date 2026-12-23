import { getCommunityStats } from "@/lib/community";
import { ArrowRight, FileText, Tags, UsersRound } from "lucide-react";
import Link from "next/link";

const STAT_META = [
  { key: "posts", label: "Stories", icon: FileText },
  { key: "members", label: "Members", icon: UsersRound },
  { key: "topics", label: "Topics", icon: Tags },
];

export default async function CommunityCta() {
  let stats = null;

  try {
    stats = await getCommunityStats();
  } catch (error) {
    console.error("COMMUNITY STATS ERROR:", error);
  }

  return (
    <section className="community-cta" aria-labelledby="community-cta-title">
      <div className="community-cta__lead">
        <span className="community-cta__icon" aria-hidden="true">
          <UsersRound size={24} />
        </span>
        <div>
          <h2 className="community-cta__title" id="community-cta-title">
            Be part of our community
          </h2>
          <p className="community-cta__text">
            Join readers and writers sharing stories, ideas, and inspiration.
          </p>
        </div>
      </div>

      {stats && (
        <div className="community-cta__stats" aria-label="Community statistics">
          {STAT_META.map((item) => {
            const Icon = item.icon;

            return (
              <div className="community-stat" key={item.key}>
                <span className="community-stat__icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <div>
                  <span className="community-stat__value">
                    {new Intl.NumberFormat("en-US").format(stats[item.key])}
                  </span>
                  <span className="community-stat__label">{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Link href="/sing-up" className="btn btn-primary community-cta__button">
        Join now
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
