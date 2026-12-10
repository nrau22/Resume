import { useRef, useState } from "react";
import "./portfolio.css";

import screenshot1 from "./assets/screenshot1.png";
import screenshot2 from "./assets/screenshot2.png";
import screenshot3 from "./assets/screenshot3.png";
import screenshot4 from "./assets/screenshot4.png";

import asukas1 from "./assets/asukas1.jpg";
import asukas2 from "./assets/asukas2.jpg";
import asukas3 from "./assets/asukas3.jpg";
import asukas4 from "./assets/asukas4.jpg";
import asukas5 from "./assets/asukas5.jpg";
import asukas6 from "./assets/asukas6.jpg";

const projects = [
  {
    id: "kauppakeskus",
    name: "Kauppakeskuksen mobiilisovellus ja hallintapaneeli",
    context: "Harjoittelu ja opinnäytetyö",
    description:
      "Kauppakeskuksen asiakkaille tarkoitettu Android- ja iOS-sovelluksen demoversio sekä sen sisältöä hallinnoiva verkkopohjainen hallintapaneeli. Ylläpitäjä päivittää tiedot hallintapaneelissa, ja muutokset näkyvät asiakkaiden mobiilisovelluksessa.",
    highlights: [
      "Myymälät ja palvelut, tarjoukset, tapahtumat ja aukioloajat",
      "Käyttäjätilit, kirjautuminen ja käyttäjäroolit (esim. ylläpitäjä ja toimittaja)",
      "Palautteen lähetys ja uutiskirjeen tilaus",
      "Hallintapaneelissa sisällön, palautteiden ja tilausten hallinta",
      "REST API ja SQLite-tietokanta, joita sovellus ja hallintapaneeli käyttävät yhdessä",
    ],
    technologies: [
      "React Native",
      "Expo",
      "React",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
    ],
    screenshotLabel: "Kauppakeskussovelluksen kuvakaappaus",
    screenshots: [screenshot1, screenshot2, screenshot3, screenshot4],
  },
  {
    id: "asukasviestinta",
    name: "Asukasviestintä linjasaneerauksissa",
    context: "Tekoälykoulutuksen työelämälähtöinen projekti",
    description:
      "Prototyyppi, jolla asentaja tekee asukastiedotteen puhelimella suoraan työmaalta. Tiedote kohdennetaan taloyhtiölle, rapulle tai asunnoille. Paikallisesti ajettava tekoäly muotoilee sen asialliseksi, ja asukas näkee sen valitsemallaan kanavalla ja kielellä.",
    highlights: [
      "Kohdennus koko taloyhtiölle, rapulle tai yhdelle tai useammalle asunnolle",
      "Nopea syöttö: pikavalinnat ja kellonajat numeronäppäimistöllä",
      "Tekoälymuotoilu paikallisella mallilla ja numerotarkistus, joka varoittaa luvuista, joita alkuperäisessä kuvauksessa ei ollut",
      "Esikatselu sähköpostina, tekstiviestinä, WhatsApp-viestinä sekä ilmoitustaulun tulosteena",
      "Käännökset englanniksi ja ruotsiksi",
      "Roolipohjaiset oikeudet: työmaapäällikkö hyväksyy tiedotteet, joita asentaja ei saa julkaista suoraan",
    ],
    note: "Prototyyppi, jossa kaikki asukas-, asunto- ja työmaatiedot ovat kuvitteellisia.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "Ollama",
    ],
    screenshotLabel: "Asukasviestintäsovelluksen kuvakaappaus",
    screenshots: [asukas1, asukas2, asukas3, asukas4, asukas5, asukas6],
    cropTop: true,
  },
];

function App() {
  const previewDialog = useRef(null);
  const [preview, setPreview] = useState(null);

  function openPreview(project, index) {
    setPreview({
      images: project.screenshots,
      labelBase: project.screenshotLabel,
      cropTop: Boolean(project.cropTop),
      index,
    });
    previewDialog.current?.showModal();
  }

  function showImage(offset) {
    setPreview((current) => {
      if (!current) return current;
      const total = current.images.length;
      return { ...current, index: (current.index + offset + total) % total };
    });
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") showImage(-1);
    if (event.key === "ArrowRight") showImage(1);
  }

  return (
    <main className="portfolio">
      <header className="profile">
        <div>
          <h1>Niko Rautio</h1>
          <p>Tieto- ja viestintätekniikan insinööri</p>
        </div>
      </header>

      <section className="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projektit</h2>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              className={`project${project.screenshots ? " project-featured" : ""}`}
              key={project.id}
            >
              <h3>{project.name}</h3>
              {project.context && (
                <p className="project-context">{project.context}</p>
              )}
              <p>{project.description}</p>

              {project.highlights && (
                <ul className="highlight-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {project.note && <p className="project-note">{project.note}</p>}

              <ul className="technology-list" aria-label="Teknologiat">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              {project.screenshots && (
                <div
                  className={`gallery${project.screenshots.length === 6 ? " gallery-six" : ""}${project.cropTop ? " crop-top" : ""}`}
                  aria-label="Kuvakaappaukset"
                >
                  {project.screenshots.map((src, index) => {
                    const label = `${project.screenshotLabel} ${index + 1}`;

                    return (
                      <button
                        type="button"
                        key={src}
                        aria-label={`Avaa ${label.toLowerCase()}`}
                        onClick={() => openPreview(project, index)}
                      >
                        <img src={src} alt="" loading="lazy" />
                      </button>
                    );
                  })}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <dialog
        className="preview"
        ref={previewDialog}
        aria-label={
          preview ? `${preview.labelBase} ${preview.index + 1}` : "Kuvakaappaus"
        }
        onClose={() => setPreview(null)}
        onKeyDown={handleKeyDown}
      >
        {preview && (
          <>
            <div className="preview-toolbar">
              <span className="preview-counter" aria-live="polite">
                {preview.index + 1} / {preview.images.length}
              </span>
              <form method="dialog">
                <button type="submit">Sulje</button>
              </form>
            </div>

            <div className="preview-stage">
              {preview.images.length > 1 && (
                <button
                  type="button"
                  className="preview-nav"
                  aria-label="Edellinen kuva"
                  onClick={() => showImage(-1)}
                >
                  ‹
                </button>
              )}

              <div
                className={`preview-image${preview.cropTop ? " crop-top" : ""}`}
              >
                <img
                  src={preview.images[preview.index]}
                  alt={`${preview.labelBase} ${preview.index + 1}`}
                />
              </div>

              {preview.images.length > 1 && (
                <button
                  type="button"
                  className="preview-nav"
                  aria-label="Seuraava kuva"
                  onClick={() => showImage(1)}
                >
                  ›
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}

export default App;