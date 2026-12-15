import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SchoolImage, NextStep, StoryCards } from "@/page-components";
import { Reveal } from "@/components/reveal";
import { Contact, LearningAction } from "@/sections";
import {
  media,
  reports,
  learningPages,
  stories,
  heritage,
  activityMedia,
} from "@/school-content";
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
          {story.date ? (
            <time dateTime={story.date}>{story.dateLabel}</time>
          ) : (
            story.dateLabel
          )}{" "}
          / {story.sourceName}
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
            <a
              className="underlined-link"
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.name} <ArrowUpRight size={16} />
            </a>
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
        {path === "/learning/ecde" ? (
          <Reveal>
            <LearningAction />
          </Reveal>
        ) : (<>
        <Reveal>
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
        </Reveal>
        </>)}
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
          title="A School Shaped by Its Community."
          intro="From a few classrooms in 1991 to a school story still unfolding, Kwa Njenga has grown alongside the community it serves."
          image={media.classrooms2025}
          caption="Kwa Njenga's classroom block at the 2025 commissioning / U.S. Embassy Nairobi / DVIDS"
        />
        <Reveal>
        <section className="section container-wide heritage-narrative">
          <div>
            <p className="eyebrow">Our beginnings / 1991</p>
            <h2 className="display">
              A place to learn. A community to belong to.
            </h2>
          </div>
          <div>
            <p className="lead-paragraph">
              The story began with a practical response to a local need:
              classrooms for children in Mukuru kwa Njenga.
            </p>
            <p>
              The Mukuru Promotion Centre's February 2025 newsletter records
              that the Sisters of Mercy, supported by Child Aid Ireland and Fr
              Pat O'Toole, built classrooms that became Mukuru Kwa Njenga
              Primary School in 1991. The account describes its subsequent
              transition to a public school.
            </p>
            <p>
              That history places the school within the wider story of Mukuru
              kwa Njenga, a Nairobi neighbourhood where families, educators and
              community partners have worked to create opportunities for
              children.
            </p>
          </div>
        </section>
        </Reveal>
        <section className="section history-section">
          <div className="container-wide">
            <div className="history-heading">
              <p className="eyebrow">Our story through time</p>
              <h2 className="display">
                Built together. Still growing.
              </h2>
              <p>
                Classrooms, creative work and everyday acts of care mark the
                chapters of the school's story.
              </p>
            </div>
            <div className="history-list">
              {heritage.map((moment, i) => (
                <article key={moment.date}>
                  <span className="history-date">{moment.date}</span>
                  <div>
                    <h3 className="display">{moment.title}</h3>
                    <p>{moment.copy}</p>
                    {i > 0 && (
                      <Link className="underlined-link" href={moment.href}>
                        Explore this chapter <ArrowUpRight size={16} />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section container-wide place-grid">
          <SchoolImage
            image={media.learners2025}
            caption="Learners at the 2025 classroom commissioning / U.S. Embassy Nairobi / DVIDS"
          />
          <div>
            <p className="eyebrow">Mukuru kwa Njenga / Our neighbourhood</p>
            <h2 className="display">
              School and community, side by side.
            </h2>
            <p>
              The school's relationship with its neighbourhood is visible in
              shared projects: parents supporting learning, teachers making
              practical materials, and partners helping improve the spaces
              children use.
            </p>
            <p>
              Classroom painting and the acquisition of tables are part of the
              ECDE revitalization effort. The work reflects a simple idea: a
              learning environment is shaped by the people who care for it.
            </p>
            <div className="editorial-links">
              <Link className="underlined-link" href="/learning/ecde">
                Discover our learning <ArrowUpRight size={16} />
              </Link>
              <Link className="underlined-link" href="/school-life">
                Explore school life <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
        <NextStep title="Become part of the conversation.">
          Meet the learning pathways and school community, then plan your visit.
        </NextStep>
      </>
    );
  if (path === "/school-life")
    return (
      <>
        <PageHero
          label="School Life"
          title="Room for every kind of discovery."
          intro="Play, poetry, music, drama and chess: experiences that invite children to take part, express ideas and learn together."
          image={media.learners2025}
          caption="School community at the 2025 classroom commissioning / U.S. Embassy Nairobi / DVIDS"
        />
        <nav
          className="activity-navigation container-wide"
          aria-label="Explore school life"
        >
          {[
            ["Play", "play"],
            ["Music, poetry & drama", "voices"],
            ["Chess", "chess"],
            ["Arts & environment", "arts"],
            ["Community initiatives", "community-initiatives"],
          ].map(([title, id]) => (
            <a href={`#${id}`} key={id}>
              {title} <span aria-hidden="true">↘</span>
            </a>
          ))}
        </nav>
        <Reveal>
        <section id="play" className="section container-wide place-grid">
          <SchoolImage
            image={activityMedia.play}
            caption="Generated early-learning illustration; replaceable with approved school photography."
          />
          <div>
            <p className="eyebrow">Play & exploration</p>
            <h2 className="display">Learning Through Play</h2>
            <p>
              Play is part of the learning itself. Classroom games, tactile
              materials and small experiments give children ways to explore,
              make choices and discover what happens next.
            </p>
            <p>
              In Kwa Njenga ECDE teaching, bottle caps become counting materials
              and ten-frames help children see number relationships. Children
              handle objects, compare quantities and share their thinking.
            </p>
            <Link className="underlined-link" href="/learning/ecde">
              Inside the early years <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        </Reveal>
        <section id="voices" className="section voices-feature">
          <div className="container-wide place-grid">
            <div>
              <p className="eyebrow">Music, poetry & drama</p>
              <h2 className="display">Finding Our Voices</h2>
              <p>
                A rhythm to share. A poem to speak. A character to bring to
                life. Creative performance gives learners different ways to
                express ideas and listen to one another.
              </p>
              <p>
                The school experience includes music-festival participation,
                alongside poetry, music and drama. Rehearsing together creates
                space for practice, collaboration and the courage to be heard.
              </p>
            </div>
            <SchoolImage
              image={activityMedia.voices}
              caption="Generated music and drama illustration; not documentation of a particular festival."
            />
          </div>
        </section>
        <section id="chess" className="section container-wide place-grid">
          <SchoolImage
            image={activityMedia.chess}
            caption="Generated chess illustration; not documentary media from the 2026 initiative."
          />
          <div>
            <p className="eyebrow">Chess / Introduced in 2026</p>
            <h2 className="display">
              Thinking Ahead, One Move at a Time
            </h2>
            <p>
              The 2026 chess initiative brings strategy and concentration into
              school life. Each move is an opportunity to consider a
              possibility, pause and think through a choice.
            </p>
            <p>
              Playing alongside others also makes learning visible: discussing
              an idea, respecting a turn and discovering another way to approach
              a problem.
            </p>
          </div>
        </section>
        <section id="arts" className="section arts-feature">
          <div className="container-wide">
            <div className="editorial-intro">
              <p className="eyebrow">Arts, literacy & environment</p>
              <h2 className="display">Ideas that reach beyond a lesson.</h2>
              <p>
                Drawing, storytelling and practical exploration connect
                classroom ideas with the world around the school.
              </p>
            </div>
            <div className="topic-grid">
              {[
                [
                  "Art with a purpose",
                  "In 2023, learners explored cleaner air through drawing in the CLEAN-Air(Africa) initiative.",
                  "art-for-cleaner-air",
                ],
                [
                  "A story shared",
                  "NABU's June 2023 visit brought Kiswahili storytelling, word puzzles and group games to Grade 2 and Grade 5 learners.",
                  "reading-together",
                ],
                [
                  "Growing with the environment",
                  "A documented gardening project turned discarded bottles into vegetable planters, connecting practical learning with community questions.",
                  "plastic-bottles-school-garden",
                ],
              ].map(([title, copy, slug]) => (
                <article key={slug}>
                  <h3 className="display">{title}</h3>
                  <p>{copy}</p>
                  <Link className="underlined-link" href={`/stories/${slug}`}>
                    Read the story <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          id="community-initiatives"
          className="section container-wide community-initiative"
        >
          <div>
            <p className="eyebrow">Community initiatives / ECDE</p>
            <h2 className="display">
              A classroom renewed, together.
            </h2>
            <p className="lead-paragraph">
              Teachers, parents and partners came together to improve the spaces
              where early learning happens.
            </p>
            <p>
              The ECDE classroom revitalization included classroom painting,
              acquisition of tables and community mobilization. It brought
              practical improvements and shared effort into the everyday
              learning environment.
            </p>
            <p>
              The work continues. Drainage, roof and floor repairs remain
              outstanding.
            </p>
          </div>
          <aside className="initiative-note">
            <span className="eyebrow">People make a place</span>
            <h3 className="display">Care you can see.</h3>
            <ul>
              <li>Classroom painting</li>
              <li>Tables for early learning</li>
              <li>Teachers, parents and partners working together</li>
            </ul>
            <Link className="underlined-link" href="/contact">
              Talk to the school <ArrowUpRight size={16} />
            </Link>
          </aside>
        </section>
        <NextStep title="What sparks your child's curiosity?">
          Ask the school about the current activity timetable and how learners
          at your child's stage can take part.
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
        <Reveal>
        <section className="section container-wide">
          <div className="section-topline">
            <p className="eyebrow">From the archive</p>
            <p>Learning, creativity & shared experiences</p>
          </div>
          <h2 className="display section-title archive-title">Stories from our community.</h2>
          <StoryCards />
        </section>
        </Reveal>
        <NextStep title="Make your own connection.">
          Find the school and prepare for a conversation about your family's
          next step.
        </NextStep>
      </>
    );
  return (
    <>
      <Contact />
      <Reveal>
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
              "Ask about required records, fees and arrangements for your first day.",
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
      </Reveal>
    </>
  );
}
