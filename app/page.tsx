import { site } from "@/content/site";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import RunPanel from "@/components/RunPanel";
import ContactForm from "@/components/ContactForm";

function Caret() {
  return (
    <span className="btn__caret" aria-hidden="true">
      ^
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav__in">
          <Logo />
          <nav className="nav__links" aria-label="Main">
            {site.nav.map((n) => (
              <a key={n.href} className="nav__link" href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="nav__right">
            <span className="nav__status">
              <span className="dot dot--live" />
              {site.hero.status}
            </span>
            <a className="btn" href="#contact">
              Start a project
              <Caret />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ---------------------------------------------------------- Hero */}
        <section className="wrap hero">
          <div className="hero__grid">
            <Reveal>
              <div>
                <h1>{site.hero.headline}</h1>
                <p className="hero__p">{site.hero.body}</p>

                <div className="hero__cta">
                  <a className="btn" href={site.hero.ctaPrimary.href}>
                    {site.hero.ctaPrimary.label}
                    <Caret />
                  </a>
                  <a className="btn btn--line" href={site.hero.ctaSecondary.href}>
                    {site.hero.ctaSecondary.label}
                  </a>
                </div>

                <div className="hero__tags">
                  {site.what.items.map((i) => (
                    <span className="tag" key={i.id}>
                      {i.title}
                    </span>
                  ))}
                  <span className="tag">Fixed quotes</span>
                  <span className="tag">No lock-in</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <RunPanel />
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------ Services */}
        <section className="section" id="what">
          <div className="wrap">
            <Reveal>
              <div className="sec__head">
                <h2 className="h2">{site.what.heading}</h2>
                <p className="p">{site.what.intro}</p>
              </div>
            </Reveal>

            <div className="grid2">
              {site.what.items.map((item, i) => (
                <Reveal key={item.id} delay={i * 80}>
                  <article className="panel">
                    <div className="panel__bar">
                      <span className="dot dot--idle" />
                      <span className="panel__title">{item.id}</span>
                    </div>

                    <div className="svc__head">
                      <h3 className="svc__title">{item.title}</h3>
                      <p className="svc__summary">{item.summary}</p>
                      <p className="svc__body">{item.body}</p>
                    </div>

                    <div className="rows">
                      {item.rows.map(([k, v]) => (
                        <div className="row" key={k}>
                          <span className="row__k">{k}</span>
                          <span className="row__v">{v}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Process */}
        <section className="section" id="process">
          <div className="wrap">
            <Reveal>
              <div className="sec__head">
                <h2 className="h2">{site.process.heading}</h2>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="pipe">
                {site.process.steps.map((s) => (
                  <div className="pipe__step" key={s.k}>
                    <p className="pipe__k">
                      <span aria-hidden="true">^</span>
                      {s.k}
                    </p>
                    <h3 className="pipe__t">{s.title}</h3>
                    <p className="pipe__b">{s.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* --------------------------------------------------------- About */}
        <section className="section" id="about">
          <div className="wrap">
            <Reveal>
              <div className="sec__head">
                <h2 className="h2">{site.about.heading}</h2>
              </div>
            </Reveal>

            <div className="about">
              <Reveal>
                <div>
                  {site.about.body.map((p, i) => (
                    <p className="about__p" key={i}>
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="panel">
                  <div className="panel__bar">
                    <span className="dot dot--idle" />
                    <span className="panel__title">facts</span>
                  </div>
                  <div className="rows">
                    {site.about.facts.map(([k, v]) => (
                      <div className="row" key={k}>
                        <span className="row__k">{k}</span>
                        <span className="row__v">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Contact */}
        <section className="section" id="contact">
          <div className="wrap">
            <div className="contact">
              <Reveal>
                <div>
                  <h2 className="h2">{site.contact.heading}</h2>
                  <p className="p" style={{ marginTop: "0.9rem" }}>
                    {site.contact.body}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="panel">
                  <div className="panel__bar">
                    <span className="dot" />
                    <span className="panel__title">new_enquiry</span>
                    <span className="panel__meta">{site.email}</span>
                  </div>
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__in">
          <Logo href="#" />
          <p className="foot__meta">{site.footer.note}</p>
          {site.products.map((p) => (
            <p className="foot__meta" key={p.href}>
              <a href={p.href}>{p.label}</a>, {p.description}
            </p>
          ))}
          <p className="foot__meta">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
