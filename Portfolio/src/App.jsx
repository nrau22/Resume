import { useRef, useState } from "react";
import "./portfolio.css";

import screenshot1 from "./assets/screenshot1.png";
import screenshot2 from "./assets/screenshot2.png";
import screenshot3 from "./assets/screenshot3.png";
import screenshot4 from "./assets/screenshot4.png";

const projects = [
  {
    id: "kauppakeskus",
    name: "Kauppakeskuksen mobiilisovellus ja hallintapaneeli",
    context: "Harjoittelu ja opinnäytetyö",
    description:
      "Kehitin kauppakeskukselle Android- ja iOS-sovelluksen demoversiota. Toteutin sovellukseen myymälälistauksen, tarjoukset, tapahtumat ja aukioloajat sekä toimintoja, joiden avulla hallintapaneelissa päivitetty sisältö näkyi mobiilisovelluksessa.",
    technologies: ["React Native", "Expo", "React", "Node.js", "Express", "SQLite"],
    screenshots: [screenshot1, screenshot2, screenshot3, screenshot4],
  },
  {
    id: "asukasviestinta",
    name: "Asukasviestintäsovellus",
    context: "Tekoälykoulutuksen työelämälähtöinen projekti",
    description:
      "Sovelluksessa tiedotteen voi kohdentaa rakennukseen, rappuun tai valittuihin asuntoihin ja esikatsella sen eri viestintäkanavia varten.",
    technologies: ["React Native", "Expo", "TypeScript", "Node.js", "Express"],
  },
  {
    id: "revontulivahti",
    name: "Revontulivahti",
    description:
      "Sovellus yhdistää revontuliennusteen, pilvisyyden ja pimeän ajan tiedot. Ajastettu tarkistus voi lähettää Discord-ilmoituksen, kun valitun paikkakunnan ennuste täyttää asetetut ehdot.",
    technologies: ["Python", "Streamlit", "GitHub Actions"],
  },
];

function App() {
  const previewDialog = useRef(null);
  const [preview, setPreview] = useState(null);

  function openPreview(src, label) {
    setPreview({ src, label });
    previewDialog.current?.showModal();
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

              <ul className="technology-list" aria-label="Teknologiat">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              {project.screenshots && (
                <div className="gallery" aria-label="Kuvakaappaukset">
                  {project.screenshots.map((src, index) => {
                    const label = `Kauppakeskussovelluksen kuvakaappaus ${index + 1}`;

                    return (
                      <button
                        type="button"
                        key={src}
                        aria-label={`Avaa ${label.toLowerCase()}`}
                        onClick={() => openPreview(src, label)}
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
        aria-label={preview?.label ?? "Kuvakaappaus"}
        onClose={() => setPreview(null)}
      >
        <form method="dialog">
          <button type="submit">Sulje</button>
        </form>
        {preview && <img src={preview.src} alt={preview.label} />}
      </dialog>
    </main>
  );
}

export default App;