import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Bell } from "lucide-react";
import styles from "./SmartAnnouncementBanner.module.css";

const dosAnnouncement = {
  headline: "LIVE BUSINESS AUTOMATION DEMO NOW AVAILABLE — Experience DOS in Action!",
  ctaLabel: "EXPLORE BRIDAL LIVE DEMO",
  href: "https://bridal.shopos.com.au/live-demo",
  colors: {
    surface: "var(--dos-forest-950)",
    glow: "var(--dos-forest-700)",
    accent: "#ffd365",
    ink: "#182310",
  },
  messages: [
    "SIMPLIFY YOUR BUSINESS",
    "AUTOMATE YOUR OPERATIONS",
    "SCALE WITH DOS",
    "EXPERIENCE MICAH LIVE",
    "DISCOVER SMART BUSINESS SYSTEMS",
  ],
};

type Announcement = Omit<typeof dosAnnouncement, "href"> & { href: string };

export default function SmartAnnouncementBanner({
  announcement = dosAnnouncement,
}: {
  announcement?: Announcement;
}) {
  const { headline, ctaLabel, href, colors, messages } = announcement;
  const theme = {
    "--sab-surface": colors.surface,
    "--sab-glow": colors.glow,
    "--sab-accent": colors.accent,
    "--sab-ink": colors.ink,
  } as CSSProperties;

  return (
    <aside className={styles.announcement} style={theme} aria-label="Site announcements">
      <div className={styles.frame}>
        <div className={styles.banner}>
          <span className={styles.icon} aria-hidden="true">
            <Bell size={22} />
          </span>
          <p className={styles.headline}>{headline}</p>
          <Link className={styles.cta} href={href}>
            {ctaLabel} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className={styles.ticker}>
        <label className={styles.pause}>
          <input type="checkbox" aria-label="Pause scrolling announcements" />
          <span aria-hidden="true" />
        </label>
        <div className={styles.viewport}>
          <div className={styles.track}>
            {[false, true].map((duplicate) => (
              <ul className={styles.messages} key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {messages.map((message) => (
                  <li key={message}>{message}<span aria-hidden="true">•</span></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
