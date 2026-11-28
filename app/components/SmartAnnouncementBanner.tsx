"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Bell } from "lucide-react";
import { DOS_WORKSPACE_DEMO_PATH } from "../lib/dos-workspace";
import styles from "./SmartAnnouncementBanner.module.css";

const micahDemoHref = `${DOS_WORKSPACE_DEMO_PATH}#micah-demo`;

const dosAnnouncement = {
  headline: "EXPERIENCE MICAH — LIVE AI VOICE & CHAT",
  ctaLabel: "EXPLORE LIVE DEMO",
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

export default function SmartAnnouncementBanner({
  announcement = dosAnnouncement,
}: {
  announcement?: typeof dosAnnouncement;
}) {
  const { headline, ctaLabel, colors, messages } = announcement;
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
          <Link
            className={styles.cta}
            href={micahDemoHref}
            onNavigate={(event) => {
              if (window.location.pathname + window.location.hash !== micahDemoHref) return;
              const demo = document.getElementById("micah-demo");
              if (!demo) return;
              event.preventDefault();
              demo.scrollIntoView();
            }}
          >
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
