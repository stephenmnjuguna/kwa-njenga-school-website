import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SchoolImage, NextStep, StoryCards } from "@/page-components";
import { Contact } from "@/sections";
import { media, reports, learningPages, stories } from "@/school-content";
import NotFound from "@/pages/not-found";

export function StoryPage({ slug }: { slug: string }) {
  const story = stories.find((s) => s.slug === slug);
  if (!story) return <NotFound />;
  return (
    <>
      <PageHero
        label="News & Community"
        title={story.title}
        intro={story.summary}
        image={story.image ?? undefined}
        caption={story.caption}
      />
      <article className="article-body container-wide">
        <p className="eyebrow">
          {story.date ? <time dateTime={story.date}>{story.dateLabel}</time> : story.dateLabel} /{" "}
          {story.sourceName}
        </p>
        {story.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <a
          className="underlined-link"
          href={story.source}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the original report <ArrowUpRight size={16} />
        </a>
        {story.relatedSources?.map((source) => (
          <p className="source-note" key={source.href}>
            <a className="underlined-link" href={source.href} target="_blank" rel="noopener noreferrer">{source.name} <ArrowUpRight size={16} /></a>
          </p>
        ))}
        {story.photoSource && (
          <p className="source-note">
            <a
              href={story.photoSource}
              target="_blank"
              rel="noopener noreferrer"
            >
              Photograph source: U.S. Embassy Nairobi / DVIDS, public domain
            </a>
          </p>
        )}
        <p>
          <Link className="underlined-link" href="/stories">
            Back to all stories
          </Link>
        </p>
      </article>
      <NextStep title="Discover the school behind the stories.">
        Explore learning and school life, then plan a conversation with the
        school.
      </NextStep>
    </>
  );
}
export function InteriorPage({ path }: { path: string }) {
  const learning = learningPages.find((p) => p.path === path);
  if (learning)
    return (
      <>
        <PageHero
          label={
            learning.stage.name === "Pre-Primary"
              ? "Pre-Primary / ECDE"
              : learning.stage.name
          }
          title={learning.title}
          intro={learning.intro}
          image={learning.stage.image}
          caption="Generated learning illustration; provisional school media."
        />
        <section className="section container-wide">
          <div className="editorial-intro">
            <p className="eyebrow">The learner experience</p>
            <h2 className="display">{learning.heading}</h2>
            <p>{learning.body}</p>
          </div>
          <div className="topic-grid">
            {learning.topics.map(([title, copy], i) => (
              <article key={title}>
                <span className="topic-number">0{i + 1}</span>
                <h3 className="display">{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          {path === "/learning/primary" && (
            <Link className="underlined-link" href="/stories/reading-together">
              Inside a documented classroom visit <ArrowUpRight size={16} />
            </Link>
          )}
        </section>
        <section className="related-strip">
          <div className="container-wide">
            <p className="eyebrow">Explore the learning journey</p>
            {learningPages
              .filter((p) => p.path !== path)
              .map((p) => (
                <Link key={p.path} href={p.path}>
                  {p.stage.name} <ArrowUpRight size={18} />
                </Link>
              ))}
          </div>
        </section>
        <NextStep>{learning.next}</NextStep>
      </>
    );
  if (path === "/our-school")
    return (
      <>
        <PageHero
          label="Our School"
          title="Rooted in Mukuru. Part of its story."
          intro="Kwa Njenga is a school shaped by its learners, its neighbourhood and the people who come together around education."
          image={media.classrooms2025}
          caption="Kwa Njenga classroom block, 2025 / U.S. Embassy Nairobi / DVIDS"
        />
        <section className="section container-wide place-grid">
          <div>
            <p className="eyebrow">A place for learning</p>
            <h2 className="display">School and community, side by side.</h2>
            <p>
              Kwa Njenga Primary School serves families in Mukuru kwa Njenga,
              Nairobi. NABU's 2023 account describes a local-government school
              closely connected to its surrounding community.
            </p>
            <p>
              That relationship is visible in the school's documented story:
              shared reading, creative projects and the development of more
              classroom space.
            </p>
            <Link className="underlined-link" href="/school-life">
              Discover school life <ArrowUpRight size={16} />
            </Link>
          </div>
          <SchoolImage
            image={media.learners2025}
            caption="Learners at the 2025 classroom commissioning / U.S. Embassy Nairobi / DVIDS"
          />
        </section>
        <section className="section history-section">
          <div className="container-wide">
            <p className="eyebrow">Documented moments</p>
            <h2 className="display">A story still growing.</h2>
            <div className="history-list">
              {stories
                .slice()
                .reverse()
                .map((s) => (
                  <article key={s.slug}>
                    {s.date ? <time dateTime={s.date}>{s.dateLabel}</time> : <span>{s.dateLabel}</span>}
                    <div>
                      <h3 className="display">{s.title}</h3>
                      <p>{s.summary}</p>
                      <Link
                        className="underlined-link"
                        href={`/stories/${s.slug}`}
                      >
                        Explore this chapter <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>
        <NextStep title="Get to know Kwa Njenga.">
          Start with the learning stage that matters to your family, or explore
          the school's location.
        </NextStep>
      </>
    );
  if (path === "/school-life")
    return (
      <>
        <PageHero
          label="School Life"
          title="Shared moments. Lasting connections."
          intro="Reading together, creating something new and gathering as a community: glimpses of life beyond an individual lesson."
          image={media.learners2025}
          caption="School community at the 2025 commissioning / U.S. Embassy Nairobi / DVIDS"
        />
        <section className="section container-wide place-grid">
          <SchoolImage
            image={media.reading}
            caption="Generated reading illustration; not documentary school photography."
          />
          <div>
            <p className="eyebrow">Words, ideas & participation</p>
            <h2 className="display">Learning has many forms.</h2>
            <p>
              NABU's 2023 visit records storytelling, group word puzzles and
              memory games. The University of Liverpool's report from the same
              year records pupils making art about cleaner air.
            </p>
            <p>
              These moments show learners listening, contributing and expressing
              ideas in different ways. Explore the dated accounts below.
            </p>
            <Link className="underlined-link" href="/stories/reading-together">
              Reading and group games <ArrowUpRight size={16} />
            </Link>
            <br />
            <Link
              className="underlined-link"
              href="/stories/art-for-cleaner-air"
            >
              Art and community health <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        <section className="participation-band">
          <div className="container-wide">
            <h2 className="display">What interests your child?</h2>
            <p>
              When you visit, ask about the current opportunities for sports,
              games, music, drama and clubs, and how learners can take part.
            </p>
          </div>
        </section>
        <NextStep title="See the everyday experience.">
          Ask the school about the current activity timetable and opportunities
          available at your child's stage.
        </NextStep>
      </>
    );
  if (path === "/stories")
    return (
      <>
        <PageHero
          label="News & Community"
          title="The moments that make a school."
          intro="Dated stories of learning, creativity and community, drawn from published accounts. Explore each story and its original source."
          image={media.classrooms2025}
          caption="The 2025 classroom expansion / U.S. Embassy Nairobi / DVIDS"
        />
        <section className="section container-wide">
          <div className="section-topline">
            <p className="eyebrow">From the archive</p>
            <p>Learning, creativity & shared experiences</p>
          </div>
          <StoryCards />
        </section>
        <NextStep title="Make your own connection.">
          Find the school and prepare for a conversation about your family's
          next step.
        </NextStep>
      </>
    );
  return (
    <>
      <PageHero
        label="Visit & Contact"
        title="Your next chapter begins with a visit."
        intro="Find Kwa Njenga in Mukuru kwa Njenga, Nairobi, and prepare the questions that matter to your family."
        image={media.classrooms2025}
        caption="Kwa Njenga, 2025 / U.S. Embassy Nairobi / DVIDS"
      />
      <Contact />
      <section className="section container-wide">
        <div className="editorial-intro">
          <p className="eyebrow">Before you travel</p>
          <h2 className="display">A little preparation helps.</h2>
          <p>
            Call the school office to arrange a suitable time to visit. Bring
            your questions about learning, admissions and the school day.
          </p>
        </div>
        <div className="topic-grid">
          {[
            [
              "Your child's stage",
              "Ask which classes have places and which learning stage is appropriate for your child.",
            ],
            [
              "The school day",
              "Discuss arrival and collection, daily routines, learning support and current activities.",
            ],
            [
              "Admissions & arrival",
              "Confirm required records, any costs, visiting hours and the correct entrance. Map results are an area guide, not a verified gate pin.",
            ],
          ].map(([title, text], i) => (
            <article key={title}>
              <span className="topic-number">0{i + 1}</span>
              <h3 className="display">{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <Link className="underlined-link" href="/learning/ecde">
          Explore the learning stages <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}
