import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SchoolImage, StoryCards } from "@/page-components";
import {
  activityMedia,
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
            A School Shaped by Its Community.
          </h2>
          <p className="welcome-lead">
            A story that began with classrooms, and grew through people.
          </p>
          <p>
            In 1991, classrooms developed by the Sisters of Mercy, with support
            from Child Aid Ireland and Fr Pat O'Toole, became Mukuru Kwa Njenga
            Primary School. That beginning is part of a continuing relationship
            between school and neighbourhood.
          </p>
          <p>
            Today, shared learning, creative expression and community-led
            improvements carry that story forward.
          </p>
          <Link className="underlined-link" href="/our-school">
            Explore our history <ArrowRight size={16} aria-hidden="true" />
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
            <span>Kwa Njenga Primary School, 2025 · Photo: U.S. Embassy Nairobi / DVIDS</span>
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
        <div className="learning-heading">
          <p className="eyebrow section-label">Learning stages</p>
          <h2 id="learning-title" className="display section-title explore-heading">Explore Our School</h2>
          <p className="learning-intro">Three stages, one journey — from first steps in ECDE to growing independence in Junior School.</p>
          <p className="learning-provenance">Images on this page are illustrative — not photographs of Kwa Njenga School.</p>
        </div>
        <div className="stage-list">
          {learningStages.map((stage, index) => (
            <article
              className={`stage-card ${stage.className}`}
              style={{ ['--i' as string]: index }}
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
                <p className="stage-alias">{stage.alias}</p>
              </div>
              <div className="stage-content">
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
    <section
      id="learning-in-action"
      className="section action-section"
      aria-labelledby="action-title"
    >
      <div className="container-wide">
        <div className="practice-heading">
          <div>
            <h2 id="action-title" className="display section-title">How Young Children Learn</h2>
          </div>
          <p>
            In the ECDE classroom, learning starts with something a child can
            touch, try or talk about. Everyday materials make room for big
            ideas.
          </p>
        </div>
        <div className="practice-layout">
          <SchoolImage
            image={activityMedia.numeracy}
            caption="Bottle-cap counting and ten-frame exploration / Generated illustration of a teaching approach, not school photography."
          />
          <div className="practice-notes">
            {[
              [
                "Play, try, discover",
                "Classroom play and tactile materials invite children to experiment, sort, build and try again.",
              ],
              [
                "Numbers you can hold",
                "Counting bottle caps and filling ten-frames make quantities visible, connecting number words with objects.",
              ],
              [
                "Stories worth sharing",
                "Listening, retelling and conversation give early readers ways to make meaning and find their own words.",
              ],
              [
                "Find out together",
                "Sharing materials, comparing ideas and solving small problems turn discovery into a shared experience.",
              ],
            ].map(([title, copy]) => (
              <article key={title}>
                <div>
                  <h3 className="display">{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
export function SchoolLife() {
  return (
    <section
      id="school-life"
      className="section life-section"
      aria-labelledby="life-title"
    >
      <div className="container-wide">
        <div className="life-heading">
          <p className="eyebrow section-label">Life at school</p>
          <h2 id="life-title" className="display section-title">
            Beyond the Classroom
          </h2>
          <p>
            Room to imagine. Courage to perform. Time to think. Discover the
            experiences that bring learners together.
          </p>
        </div>
        <div className="life-stories">
          <article className="life-voices" style={{ ['--i' as string]: 0 }}>
            <SchoolImage
              image={activityMedia.voices}
              caption="Generated performance illustration; not a photograph of music-festival participation."
            />
            <div className="life-story-copy">
              <p className="eyebrow">Music, poetry & drama</p>
              <h3 className="display">Finding Our Voices</h3>
              <p>
                From a shared rhythm to a spoken poem, music and drama give
                learners ways to express themselves.
              </p>
              <Link className="underlined-link" href="/school-life#voices">
                Explore creative expression <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
          <article className="life-chess" style={{ ['--i' as string]: 1 }}>
            <SchoolImage
              image={activityMedia.chess}
              caption="Generated chess illustration; not a photograph of the school's 2026 initiative."
            />
            <div className="life-story-copy">
              <p className="eyebrow">Chess & strategic thinking</p>
              <h3 className="display">
                Thinking Ahead, One Move at a Time
              </h3>
              <p>
                A board, a question and a choice. Chess offers learners a space
                to practise concentration, consider possibilities and learn
                alongside one another.
              </p>
              <Link className="underlined-link" href="/school-life#chess">
                Meet the chess initiative <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
        </div>
        <div className="life-end">
          <Link className="underlined-link" href="/school-life">
            Explore all of school life <ArrowUpRight size={16} />
          </Link>
          <Link href="/school-life#community-initiatives">
            How our community is renewing ECDE classrooms{" "}
            <ArrowUpRight size={16} />
          </Link>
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
  return <section id="visit" className="visit-home" aria-label="Visit Kwa Njenga"><Contact embedded /></section>;
}

function LocationMap() {
  const [failed, setFailed] = useState(false);
  const zoom = 15;
  const scale = 2 ** zoom;
  const tileX = (location.longitude + 180) / 360 * scale;
  const latitude = location.latitude * Math.PI / 180;
  const tileY = (1 - Math.asinh(Math.tan(latitude)) / Math.PI) / 2 * scale;
  return (
    <div className={`visit-map-view${failed ? " is-unavailable" : ""}`}>
      {failed ? (
        <div className="visit-map-unavailable" role="status">
          <MapPin size={36} strokeWidth={1.3} aria-hidden="true" />
          <p className="display">Find your way to Kwa Njenga.</p>
          <span>Map preview unavailable. Open Google Maps below to explore the area.</span>
        </div>
      ) : (
        <a className="visit-map-image" href={location.mapsSearch} target="_blank" rel="noopener noreferrer" aria-label="Explore the Mukuru kwa Njenga area in Google Maps">
          <div className="visit-map-tiles" style={{ left: `calc(50% - ${(1 + tileX % 1) * 256}px)`, top: `calc(50% - ${(1 + tileY % 1) * 256}px)` }} aria-hidden="true">
            {[-1, 0, 1].flatMap(row => [-1, 0, 1].map(col => (
              <img key={`${row}-${col}`} src={`https://tile.openstreetmap.org/${zoom}/${Math.floor(tileX) + col}/${Math.floor(tileY) + row}.png`} width="256" height="256" alt="" loading="lazy" onError={() => setFailed(true)} />
            )))}
          </div>
          <span className="visit-map-marker"><MapPin size={23} aria-hidden="true" /><span>Mukuru kwa Njenga<small>School area</small></span></span>
        </a>
      )}
      {!failed && <a className="visit-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>}
    </div>
  );
}

export function Contact({ embedded = false }: { embedded?: boolean }) {
  const { phone, phoneInternational, email, admissionsEmail, gateAddress, visitingHours } = school.contact;
  const Heading = embedded ? "h2" : "h1";
  const MapHeading = embedded ? "h3" : "h2";
  return (
    <section id="contact" className={`section visit-contact${embedded ? " visit-contact-home" : ""}`} aria-labelledby="contact-title">
      <div className="container-wide visit-contact-grid">
        <div className="visit-contact-copy">
          <p className="eyebrow">Visit Kwa Njenga</p>
          <Heading id="contact-title" className="display visit-contact-title">Plan your <em>visit.</em></Heading>
          <p className="visit-contact-intro">A conversation is a good place to begin. Get in touch about admissions, learning or a visit to Kwa Njenga School.</p>
          <dl className="visit-contact-details">
            {phone && <div><Phone size={19} strokeWidth={1.5} aria-hidden="true" /><dt>Telephone</dt><dd><a className="visit-phone" href={`tel:${phoneInternational}`}>{phone}<ArrowUpRight size={17} aria-hidden="true" /></a></dd></div>}
            {email && <div><Mail size={19} strokeWidth={1.5} aria-hidden="true" /><dt>General enquiries</dt><dd><a href={`mailto:${email}`}>{email}<ArrowUpRight size={17} aria-hidden="true" /></a></dd></div>}
            <div><Mail size={19} strokeWidth={1.5} aria-hidden="true" /><dt>Admissions</dt><dd><a href={`mailto:${admissionsEmail}`}>{admissionsEmail}<ArrowUpRight size={17} aria-hidden="true" /></a></dd></div>
          </dl>
          <p className="visit-contact-note">{visitingHours || "Please call ahead to arrange a time to visit."}</p>
          <nav className="visit-contact-links" aria-label="Explore and plan your visit">
            <div><h3>Learning & admissions</h3><Link href="/learning/ecde">Pre-Primary / ECDE <ArrowUpRight size={14} aria-hidden="true" /></Link><Link href="/learning/primary">Primary School <ArrowUpRight size={14} aria-hidden="true" /></Link><Link href="/learning/junior-school">Junior School <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
            <div><h3>Visiting & information</h3><a href="#contact-map">Find us & directions <ArrowRight size={14} aria-hidden="true" /></a><Link href="/school-life">School Life <ArrowUpRight size={14} aria-hidden="true" /></Link><Link href="/stories">News & Community <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
          </nav>
        </div>
        <aside id="contact-map" className="visit-map-panel" aria-labelledby="visit-map-title">
          <div className="visit-map-top"><span className="eyebrow">Our neighbourhood</span><span>Nairobi, Kenya</span></div>
          <LocationMap />
          <div className="visit-map-info">
            <p className="eyebrow">Kwa Njenga School</p>
            <MapHeading id="visit-map-title" className="display visit-map-heading">Mukuru kwa Njenga<span>Nairobi</span></MapHeading>
            {gateAddress && gateAddress !== "Mukuru kwa Njenga, Nairobi, Kenya" && <p>{gateAddress}</p>}
            <p className="visit-arrival-note">The map shows the school area. Call us for the visitor entrance.</p>
            <div className="visit-map-actions">
              <a className="visit-directions" href={location.directions} target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className="visit-google-link" href={location.mapsSearch} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </aside>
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
          <p>Learning, school life and community.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/our-school">Our School</Link>
          <Link href="/#learning">Learning</Link>
          <Link href="/school-life">School Life</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
      <div className="container-wide footer-bottom">
        <span>
          © {new Date().getFullYear()} {school.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
