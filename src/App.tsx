import {
  about,
  background,
  contact,
  expertise,
  hero,
  practiceAreas,
  site,
  skills,
} from "./data/content";
import {
  ArrowRight,
  ArrowUpRight,
  ColumnMotif,
  LinkedIn,
  Moon,
  OpenEmail,
  PracticeIcon,
  Sun,
} from "./components/Icons";
import { useTheme } from "./hooks/useTheme";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Monogram() {
  return <span className="monogram">{site.initials}</span>;
}

export default function App() {
  const { theme, toggle } = useTheme();

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`;

  return (
    <div className="page" id="top">
      {/* Navigation */}
      <header className="nav">
        <div className="container nav__inner">
          <button type="button" className="nav__home" onClick={() => scrollToId("top")} aria-label="Back to top">
            <Monogram />
            <span className="mono nav__name">{site.name.toUpperCase()}</span>
          </button>

          <nav className="nav__actions" aria-label="Primary">
            <button type="button" className="nav__link nav__link--hide-sm" onClick={() => scrollToId("expertise")}>
              Expertise
            </button>
            <button type="button" className="nav__link" onClick={() => scrollToId("about")}>
              About
            </button>
            <button type="button" className="nav__link nav__link--hide-sm" onClick={() => scrollToId("background")}>
              Education
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>
            <button type="button" className="btn btn--solid btn--nav" onClick={() => scrollToId("contact")}>
              Contact
              <ArrowUpRight className="btn__icon--hide-sm" />
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero__motif" aria-hidden="true">
            <ColumnMotif />
          </div>
          <div className="container hero__inner">
            <div className="hero__intro">
              <div className="kicker">
                <span className="kicker__rule" />
                <p className="mono kicker__text">
                  <span>{hero.kicker[0]}</span>
                  <span className="kicker__sep" aria-hidden="true">
                    /
                  </span>
                  <span>{hero.kicker[1]}</span>
                </p>
              </div>

              <h1 className="hero__title">
                <span className="hero__title-1">{hero.titleLine1}</span>
                <span className="hero__title-2">{hero.titleLine2}</span>
              </h1>

              <div className="hero__bio">
                <p className="hero__name">{site.name}</p>
                <p className="hero__text">{hero.bio}</p>
              </div>

              <div className="hero__actions">
                <button type="button" className="btn btn--solid" onClick={() => scrollToId("about")}>
                  About me
                  <ArrowRight />
                </button>
                <button type="button" className="btn btn--outline" onClick={() => scrollToId("contact")}>
                  Get in touch
                  <ArrowRight />
                </button>
              </div>
            </div>

            <figure className="portrait">
              <div className="portrait__frame">
                <span className="portrait__keyline" />
                <img
                  className="portrait__img"
                  src="/images/portrait.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={432}
                  height={452}
                />
              </div>
              <figcaption className="mono portrait__caption">
                <span className="portrait__caption-left">{hero.portraitCaptionLeft}</span>
                <span className="portrait__caption-right">{hero.portraitCaptionRight}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Practice index */}
        <button type="button" className="index" onClick={() => scrollToId("expertise")}>
          <span className="container index__inner">
            <span className="mono index__label">PRACTICE INDEX ↓</span>
            <span className="index__items index__items--lg">
              <span>Legal tech</span>
              <span>Data protection &amp; privacy</span>
              <span>Technology &amp; IP</span>
              <span>Commercial contracts</span>
              <span>Regulatory compliance</span>
            </span>
            <span className="index__items index__items--md">
              <span>Legal tech</span>
              <span>Privacy</span>
              <span>Tech &amp; IP</span>
              <span>Contracts</span>
              <span>Compliance</span>
            </span>
            <span className="index__items index__items--sm">
              <span>Legal tech · Privacy · Technology &amp; IP</span>
              <span>Commercial contracts · Compliance</span>
            </span>
          </span>
        </button>

        {/* Expertise */}
        <section className="section section--brand" id="expertise">
          <div className="container">
            <div className="section__intro">
              <div className="section__title">
                <p className="mono section__kicker">{expertise.kicker}</p>
                <h2 className="section__heading">{expertise.title}</h2>
              </div>
              <p className="section__summary">{expertise.summary}</p>
            </div>

            <div className="practice">
              {practiceAreas.map((area, i) => (
                <article className="practice__card" key={area.title}>
                  <div className="practice__top">
                    <PracticeIcon name={area.icon} />
                    <span className="mono practice__num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="practice__title">{area.title}</h3>
                  <p className="practice__text">{area.description}</p>
                </article>
              ))}

              <div className="practice__card practice__card--inquiry">
                <p className="mono practice__inquiry-label">HAVE A QUESTION?</p>
                <p className="practice__title">Let’s talk</p>
                <button type="button" className="link-arrow" onClick={() => scrollToId("contact")}>
                  Start a conversation
                  <ArrowUpRight />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section section--card" id="about">
          <div className="container about">
            <div className="about__title">
              <p className="mono section__kicker section__kicker--readable">{about.kicker}</p>
              <h2 className="about__heading">{about.titleLine1}</h2>
              <h2 className="about__heading about__heading--italic">{about.titleLine2}</h2>
            </div>
            <div className="about__body">
              <p className="about__lead">{about.lead}</p>
              <p className="about__text">{about.body}</p>
              <p className="about__text">{about.closing}</p>
            </div>
          </div>
        </section>

        {/* Background */}
        <section className="section section--light" id="background">
          <div className="container">
            <div className="section__intro">
              <div className="section__title">
                <p className="mono section__kicker section__kicker--readable">{background.kicker}</p>
                <h2 className="section__heading section__heading--primary">{background.title}</h2>
              </div>
              <p className="section__summary section__summary--secondary">{background.summary}</p>
            </div>

            <div className="timeline">
              <ul className="timeline__list">
                {background.education.map((item) => (
                  <li className="entry" key={item.date}>
                    <p className="mono entry__date">{item.date}</p>
                    <div className="entry__body">
                      <h3 className="entry__title">{item.title}</h3>
                      <p className="entry__org">{item.org}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section section--card" id="skills">
          <div className="container">
            <div className="section__intro">
              <div className="section__title">
                <p className="mono section__kicker section__kicker--readable">{skills.kicker}</p>
                <h2 className="section__heading section__heading--primary">{skills.title}</h2>
              </div>
              <p className="section__summary section__summary--secondary">{skills.summary}</p>
            </div>

            <div className="skills">
              {skills.groups.map((group) => (
                <article className="skills__group" key={group.title}>
                  <h3 className="skills__title">{group.title}</h3>
                  <ul className="skills__list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section section--brand section--contact" id="contact">
          <div className="container contact">
            <div className="contact__invite">
              <p className="mono section__kicker">{contact.kicker}</p>
              <h2 className="contact__heading">{contact.title}</h2>
              <p className="contact__body">{contact.body}</p>
            </div>
            <div className="contact__action">
              <div className="contact__buttons">
                <a className="btn btn--champagne" href={mailto}>
                  {contact.action}
                  <OpenEmail />
                </a>
                <a
                  className="btn btn--ghost"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rhun on LinkedIn (opens in a new tab)"
                >
                  LinkedIn
                  <LinkedIn />
                </a>
              </div>
              <p className="mono contact__note">
                {site.email} · {site.location}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__identity">
            <span className="footer__mark">{site.initials}</span>
            <span className="mono footer__name">{site.name.toUpperCase()}</span>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <button type="button" onClick={() => scrollToId("expertise")}>
              Expertise
            </button>
            <button type="button" onClick={() => scrollToId("about")}>
              About
            </button>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <button type="button" onClick={() => scrollToId("top")}>
              Back to top ↑
            </button>
          </nav>
        </div>
      </footer>

    </div>
  );
}
