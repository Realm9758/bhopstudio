import { site } from "@/content/site";
import Logo from "@/components/Logo";
import Shelf from "@/components/Shelf";
import { Arrow } from "@/components/Icons";

export default function Home() {
  const r = site.readme;

  return (
    <>
      <main>
        <Shelf app={site.apps[0]} />

        {/* The card that came folded inside the box. */}
        <section className="leaflet" aria-labelledby="readme">
          <div className="leaflet__col">
            <h2 className="leaflet__h" id="readme">
              {r.title}
            </h2>
            {r.note.map((p) => (
              <p className="leaflet__p" key={p}>
                {p}
              </p>
            ))}
            <p className="leaflet__sign">{r.sign}</p>
          </div>

          <figure className="leaflet__col leaflet__quote">
            <blockquote className="leaflet__bq">
              <p>{r.quote}</p>
            </blockquote>
            <figcaption className="leaflet__label">{r.quoteLabel}</figcaption>
            <a className="leaflet__more" href={r.more.href}>
              {r.more.label}
              <Arrow className="leaflet__arrow" />
            </a>
          </figure>
        </section>
      </main>

      <footer className="foot">
        <Logo href="#headline" className="logo--foot" />
        <p>{site.footer.note}</p>
        <nav className="foot__links" aria-label="Apps">
          {site.apps.map((a) => (
            <a key={a.id} href={a.href}>
              {a.name}
            </a>
          ))}
        </nav>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <p className="foot__c">© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </>
  );
}
