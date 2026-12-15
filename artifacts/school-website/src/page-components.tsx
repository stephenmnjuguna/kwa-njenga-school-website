import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { type SchoolMedia, stories } from "@/school-content";

export function SchoolImage({
  image,
  caption,
  className = "",
  eager = false,
}: {
  image: SchoolMedia;
  caption?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`school-image ${className}`}>
      <picture>
        {image.webp && <source srcSet={image.webp} type="image/webp" />}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={eager ? "eager" : "lazy"}
        />
      </picture>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
export function PageHero({
  label,
  title,
  intro,
  image,
  caption,
}: {
  label: string;
  title: string;
  intro: string;
  image?: SchoolMedia;
  caption?: string;
}) {
  return (
    <section className="page-hero">
      <div className="container-wide">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
        </nav>
        <div className={`page-hero-grid ${!image ? "text-only" : ""}`}>
          <div>
            <p className="eyebrow">{label}</p>
            <h1 className="display">{title}</h1>
            <p className="page-intro">{intro}</p>
          </div>
          {image && <SchoolImage image={image} caption={caption} eager />}
        </div>
      </div>
    </section>
  );
}
export function NextStep({
  title = "Come with your questions.",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="next-step">
      <div className="container-wide">
        <div>
          <p className="eyebrow">Your next step</p>
          <h2 className="display">{title}</h2>
          <p>{children}</p>
        </div>
        <Link className="button button-light" href="/contact">
          Plan your visit <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function StoryCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`story-grid ${compact ? "compact" : ""}`}>
      {stories.map((story, index) => (
        <article
          key={story.slug}
          className={`news-card ${index === 0 ? "news-featured" : ""}`}
          style={{ ['--i' as string]: index }}
        >
          {story.image && (
            <SchoolImage image={story.image} caption={story.caption} />
          )}
          <div className="news-copy">
            <p className="eyebrow">
              <span className="story-category">{story.category}</span>
              <span className="story-date">
                {story.date ? (
                  <time dateTime={story.date}>{story.dateLabel}</time>
                ) : (
                  story.dateLabel
                )}
              </span>
            </p>
            <h3 className="display">
              <Link href={`/stories/${story.slug}`}>{story.title}</Link>
            </h3>
            <p>{story.summary}</p>
            <Link className="underlined-link" href={`/stories/${story.slug}`}>
              Read the story <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
