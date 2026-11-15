import { ArrowRight, ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import { learningStages, location, media, reports, school } from "@/school-content";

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
            Rooted in <em>Mukuru.</em>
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
          <a className="underlined-link" href="#learning">
            Follow the learning journey{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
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
            A path for <em>every stage.</em>
          </h2>
          <p>
            Three learning pathways, each with room to grow. Explore where your
            child is now and what comes next.
          </p>
        </div>
        <div className="stage-list">
          {learningStages.map((stage) => (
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
                <div className="stage-index"><span>{stage.foot}</span></div>
                <p className="stage-alias">{stage.alias}</p>
                <h3 className="display">{stage.name}</h3>
                {stage.gradeRange && (
                  <p className="stage-grade">{stage.gradeRange}</p>
                )}
                <p className="stage-line">{stage.line}</p>
                <p className="stage-copy">{stage.description}</p>
                <a
                  href="#visit"
                  className="stage-link"
                  aria-label={`${stage.name}: ${stage.action.toLowerCase()}`}
                >
                  {stage.action} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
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
            The day is more than <em>a timetable.</em>
          </h2>
          <p>
            Shared stories, creative work and games bring the school day to life.
          </p>
        </div>
        <div className="life-layout">
          <figure className="editorial-photo life-photo">
            <img
              src={media.primaryLearning.src}
              alt={media.primaryLearning.alt}
              loading="lazy"
              width={media.primaryLearning.width}
              height={media.primaryLearning.height}
            />
            <figcaption>
              <span>Learning together</span>
              <span>Illustrative image; school photography to follow</span>
            </figcaption>
          </figure>
          <div className="life-topics">
            <article>
              <span>Reading</span>
              <h3>Reading and understanding</h3>
              <p>
                In a NABU visit, Grade 2 and Grade 5 learners shared a Kiswahili
                story, then explored it through group word games.
              </p>
              <SourceLink href={reports.nabu}>Read the NABU story</SourceLink>
            </article>
            <article>
              <span>Creative work</span>
              <h3>Art with a purpose</h3>
              <p>
                Kwa Njenga pupils used art to explore cleaner air in a project
                reported by the University of Liverpool in 2023.
              </p>
              <SourceLink href={reports.liverpool}>Read the report</SourceLink>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section
      id="community"
      className="section community-section"
      aria-labelledby="community-title"
    >
      <div className="container-wide">
        <div className="community-heading">
          <p className="eyebrow">School & community</p>
          <h2 id="community-title" className="display section-title">
            Building a place to <em>learn together.</em>
          </h2>
          <p>
            Learners, families and partners marked a new chapter for the school
            when its classroom expansion was completed in 2025.
          </p>
        </div>
        <div className="community-cards">
          <article className="community-card">
            <img className="community-photo" src={media.learners2025.src} alt="" loading="lazy" width={media.learners2025.width} height={media.learners2025.height} />
            <span>School community / April 2025</span>
            <h3 className="display">A day shared by the school.</h3>
            <p>
              Learners, educators and community members gathered to mark the
              completed classroom expansion.
            </p>
            <SourceLink href="https://www.dvidshub.net/image/9227645/massachusetts-national-guard-expands-nairobi-school-marks-10-year-partnership-with-kenya">View the 2025 photo</SourceLink>
          </article>
          <article className="community-card">
            <img
              className="community-photo"
              src={media.classrooms2025.src}
              alt=""
              loading="lazy"
              width={media.classrooms2025.width}
              height={media.classrooms2025.height}
            />
            <span>Space for learning / April 2025</span>
            <h3 className="display">New classrooms for the school.</h3>
            <p>
              Eight classrooms and three ablution blocks were handed over in
              April 2025, according to Kenya News Agency.
            </p>
            <SourceLink href={reports.kna}>Kenya News Agency report</SourceLink>
          </article>
        </div>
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
            Make your next step <em>a clear one.</em>
          </h2>
          <p className="visit-intro">
            Choosing a school begins with a conversation. Ask the school office
            about current places, admissions and a suitable time to visit.
          </p>
          <a className="button button-light" href="#contact">
            Find the school <ArrowUpRight size={18} aria-hidden="true" />
          </a>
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
  const { phone, email, gateAddress, visitingHours } = school.contact;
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
            area below and confirm the entrance with the school before travelling.
          </p>
        </div>
        <div className="contact-panel">
          <MapPin size={28} strokeWidth={1.5} aria-hidden="true" />
          <h3>Visit the school</h3>
          {gateAddress && <p>{gateAddress}</p>}
          {visitingHours && <p>{visitingHours}</p>}
          {phone && (
            <p>
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
            </p>
          )}
          {email && (
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          )}
          <div className="school-map">
            <iframe title="Map of the Mukuru kwa Njenga area around the school" src={location.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="map-fallback">
              <span>Mukuru kwa Njenga, Nairobi</span>
              <a href="https://www.openstreetmap.org/node/949597323" target="_blank" rel="noopener noreferrer">Open area map <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="map-actions">
            <a className="button map-directions" href={location.directions} target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="underlined-link" href={location.mapsSearch} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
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
          <a className="footer-brand" href="#top">
            {school.name}
            <span>.</span>
          </a>
          <p>
            {school.locality}, {school.city}
            <br />
            Learning, school life and community.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#welcome">Our school</a>
          <a href="#learning">Learning stages</a>
          <a href="#school-life">School life</a>
          <a href="#community">Community</a>
          <a href="#visit">Visiting</a>
          <a href="#contact">Find us</a>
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
