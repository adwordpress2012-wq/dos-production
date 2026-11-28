/* eslint-disable jsx-a11y/media-has-caption -- Caption tracks depend on the supplied media. */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "../home.module.css";
import feature from "./VideoFeature.module.css";

type VideoFeatureProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string[];
  presenter?: { name: string; role: string };
  video: { src: string; poster: string; captions?: string };
  disclosure?: string;
  cta: { href: string; label: string };
};

export default function VideoFeature({
  id,
  eyebrow,
  title,
  description,
  presenter,
  video,
  disclosure,
  cta,
}: VideoFeatureProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={`${styles.container} ${feature.grid}`}>
        <div className={feature.heading}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={id}>{title}</h2>
        </div>
        <figure className={feature.media}>
          <video
            className={feature.video}
            aria-labelledby={id}
            controls
            playsInline
            preload="none"
            poster={video.poster}
            width={1920}
            height={1080}
          >
            <source src={video.src} type="video/mp4" />
            {video.captions && (
              <track kind="captions" src={video.captions} srcLang="en" label="English" />
            )}
            <a href={video.src}>Open the MP4 video</a>
          </video>
          {disclosure && <figcaption>{disclosure}</figcaption>}
        </figure>
        <div className={feature.details}>
          {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {presenter && (
            <p className={feature.presenter}>
              <strong>{presenter.name}</strong>
              <span>{presenter.role}</span>
            </p>
          )}
          <Link href={cta.href} className={styles.primary}>
            {cta.label}
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
