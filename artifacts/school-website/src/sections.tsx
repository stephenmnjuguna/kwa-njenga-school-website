import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import { SchoolImage, StoryCards } from "@/page-components";
import {
  learningStages,
  location,
  media,
  reports,
  school,
} from "@/school-content";

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className="source-inline"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

export function Welcome() {
  return (
    <section
      id="welcome"
      className="section welcome-section"
      aria-labelledby="welcome-title"
    >
      <div className="container-wide welcome-grid">
        <div className="welcome-copy">
          <p className="eyebrow section-label">Our school</p>
          <h2 id="welcome-title" className="display section-title">
            Rooted in Mukuru.
            <br />
            Growing with its learners.
          </h2>
          <p className="welcome-lead">
            {school.name} is part of everyday life in {school.locality},{" "}
            {school.city}.
          </p>
          <p>
            The school's story stretches from early learning through the primary
            and junior years. Along the way, classrooms, creative work and
            community projects give learners different ways to take part.
          </p>
          <Link className="underlined-link" href="/our-school">
            Get to know the school <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <figure className="editorial-photo welcome-photo">
          <img
            src={media.classrooms2025.src}
            alt={media.classrooms2025.alt}
            loading="lazy"
            width={media.classrooms2025.width}
            height={media.classrooms2025.height}
          />
          <figcaption>
            <span>Kwa Njenga, 2025</span>
            <span>Classroom block at the 2025 commissioning</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Learning() {
  return (
    <section
      id="learning"
      className="section learning-section"
      aria-labelledby="learning-title"
    >
      <div className="container-wide">
        <div className="section-topline">
          <p className="eyebrow">Learning pathways</p>
          <p>Pre-Primary · Primary · Junior School</p>
        </div>
        <div className="learning-heading">
          <h2 id="learning-title" className="display section-title">
            A path for every stage.
          </h2>
          <p>
            Three learning pathways, each with room to grow. Explore where your
            child is now and what comes next.
          </p>
        </div>
        <div className="stage-list">
          {learningStages.map((stage, index) => (
            <article
              className={`stage-card ${stage.className}`}
              key={stage.name}
            >
              <div className="stage-media">
                <picture>
                  {stage.image.webp && (
                    <source srcSet={stage.image.webp} type="image/webp" />
                  )}
                  <img
                    src={stage.image.src}
                    alt={stage.image.alt}
                    loading="lazy"
                    width={stage.image.width}
                    height={stage.image.height}
                  />
                </picture>
              </div>
              <div className="stage-content">
                <small className="media-note">
                  Illustrative learning scene
                </small>

                <p className="stage-alias">{stage.alias}</p>
                <h3 className="display">{stage.name}</h3>
                {stage.gradeRange && (
                  <p className="stage-grade">{stage.gradeRange}</p>
                )}

                <p className="stage-copy">{stage.description}</p>
                <Link
                  href={
                    [
                      "/learning/ecde",
                      "/learning/primary",
                      "/learning/junior-school",
                    ][index]
                  }
                  className="stage-link"
                  aria-label={`Explore ${stage.name}`}
                >
                  Explore this stage{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LearningAction() {
  return (
    <section className="section action-section">
      <div className="container-wide action-grid">
        <div className="action-intro">
          <p className="eyebrow section-label">Learning in action</p>
          <h2 className="display section-title">
            A story opens
            <br />a world of ideas.
          </h2>
          <p>
            Listening, talking, puzzling things out. In NABU's 2023 visit, a
            Kiswahili story became the starting point for group word games with
            Grade 2 and Grade 5 learners.
          </p>
          <Link className="underlined-link" href="/stories/reading-together">
            Inside the reading visit <ArrowUpRight size={16} />
          </Link>
        </div>
        <SchoolImage
          image={media.reading}
          caption="Generated reading illustration; not a photograph of the NABU visit."
        />
      </div>
    </section>
  );
}
export function SchoolLife() {
  return (
    <section id="school-life" className="section life-section">
      <div className="container-wide">
        <div className="life-heading">
          <p className="eyebrow section-label">Life at school</p>
          <h2 className="display section-title">
            Together is part
            <br />
            of the learning.
          </h2>
          <p>
            From shared classroom discoveries to moments that bring the
            community together.
          </p>
        </div>
        <div className="life-photo-pair">
          <SchoolImage
            image={media.learners2025}
            caption="Learners at the classroom commissioning, 2025 / U.S. Embassy Nairobi / DVIDS"
          />
          <div>
            <SchoolImage
              image={media.classrooms2025}
              caption="More space for learning, 2025 / U.S. Embassy Nairobi / DVIDS"
            />
            <h3 className="display">A place to take part.</h3>
            <p>
              Explore documented stories of reading, art and school community.
            </p>
            <Link className="underlined-link" href="/school-life">
              Explore school life <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Community() {
  return (
    <section id="community" className="section community-section">
      <div className="container-wide">
        <div className="community-heading">
          <p className="eyebrow">News & Community</p>
          <h2 className="display section-title">
            Learning. Creating. Growing together.
          </h2>
          <Link className="underlined-link" href="/stories">
            All community stories <ArrowUpRight size={16} />
          </Link>
        </div>
        <StoryCards compact />
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section
      id="visit"
      className="section visit-section"
      aria-labelledby="visit-title"
    >
      <div className="container-wide visit-grid">
        <div>
          <p className="eyebrow">For parents & guardians</p>
          <h2 id="visit-title" className="display section-title">
            Make your next step a clear one.
          </h2>
          <p className="visit-intro">
            Choosing a school begins with a conversation. Ask the school office
            about current places, admissions and a suitable time to visit.
          </p>
          <Link className="button button-light" href="/contact">
            Find the school <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="visit-list" aria-label="Planning your visit">
          <div>
            <span aria-hidden="true">•</span>
            <p>
              <strong>Choose the right learning stage.</strong> Ask which
              current classes and grades are available.
            </p>
          </div>
          <div>
            <span aria-hidden="true">•</span>
            <p>
              <strong>Check what to bring.</strong> Confirm any required records
              and the school's admissions process.
            </p>
          </div>
          <div>
            <span aria-hidden="true">•</span>
            <p>
              <strong>Plan your arrival.</strong> Ask the office for visiting
              hours and directions to the correct entrance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [mapVisible, setMapVisible] = useState(true);
  const { phone, phoneInternational, email, admissionsEmail, gateAddress, visitingHours } = school.contact;
  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container-wide contact-grid">
        <div>
          <p className="eyebrow">Find us</p>
          <h2 id="contact-title" className="display section-title">
            A school in <em>Mukuru kwa Njenga.</em>
          </h2>
          <p className="contact-intro">
            {school.name} is in {school.locality}, {school.city}. Explore the
            area below and confirm the entrance with the school before
            travelling.
          </p>
        </div>
        <div className="contact-panel">
          <MapPin size={28} strokeWidth={1.5} aria-hidden="true" />
          <h3>Visit the school</h3>
          {gateAddress && <p>{gateAddress}</p>}
          {visitingHours && <p>{visitingHours}</p>}
          {phone && (
            <p>
              <span className="contact-label">Telephone</span>
              <a className="contact-phone" href={`tel:${phoneInternational}`}>{phone}</a>
            </p>
          )}
          {email && (
            <p>
              <span className="contact-label">General enquiries</span>
              <span className="contact-email">{email}</span>
            </p>
          )}
          <p><span className="contact-label">Admissions</span><span className="contact-email">{admissionsEmail}</span></p>
          <div className="school-map">
            {mapVisible ? (
              <iframe
                title="Map of the Mukuru kwa Njenga area around the school"
                src={location.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="map-preview">
                <MapPin size={36} aria-hidden="true" />
                <p className="eyebrow">Mukuru kwa Njenga</p>
                <h4 className="display">Find us in Nairobi.</h4>
                <p>
                  Area guide only. Confirm the visitor entrance before
                  travelling.
                </p>
                <button
                  className="button button-dark"
                  onClick={() => setMapVisible(true)}
                >
                  Load area map
                </button>
              </div>
            )}
            <div className="map-fallback">
              <span>Mukuru kwa Njenga, Nairobi</span>
              <a
                href={location.mapsSearch}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open area map <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="map-actions">
            <a
              className="button map-directions"
              href={location.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="underlined-link"
              href={location.mapsSearch}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide footer-grid">
        <div>
          <Link className="footer-brand" href="/">
            {school.name}
            <span>.</span>
          </Link>
          <p>
            {school.locality}, {school.city}
            <br />
            Learning, school life and community.
          </p>
          <div className="footer-contacts">
            <a href={`tel:${school.contact.phoneInternational}`}>{school.contact.phone}</a>
            <span>{school.contact.email}</span>
            <span>{school.contact.admissionsEmail}</span>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/learning/ecde">Pre-Primary / ECDE</Link>
          <Link href="/learning/junior-school">Junior School</Link>
          <Link href="/our-school">Our school</Link>
          <Link href="/learning/primary">Learning stages</Link>
          <Link href="/school-life">School life</Link>
          <Link href="/stories">Community</Link>
          <Link href="/contact">Visiting</Link>
          <Link href="/contact">Find us</Link>
        </nav>
      </div>
      <div className="container-wide footer-bottom">
        <span>
          {school.name} · {school.locality}, {school.city}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
