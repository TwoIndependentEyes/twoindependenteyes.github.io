import { FILM_AND_TV_SECTIONS } from "../content.js?v=20261209-laurel";

const FILM_INDEX = document.getElementById("film-index");

const createLine = (position) =>
  Object.assign(document.createElement("span"), {
    className: `entry-line entry-line--${position}`,
  });

const createEntry = ({ title, type, genre, logline, href, laurel }) => {
  const entry = Object.assign(document.createElement("a"), {
    className: "entry",
    href: href || "coming-soon",
  });
  if (entry.origin !== window.location.origin) entry.target = "_blank";

  const meta = document.createElement("div");
  meta.className = "entry-meta";
  meta.append(
    Object.assign(document.createElement("h2"), {
      className: "entry-title",
      textContent: title,
    }),
    Object.assign(document.createElement("p"), {
      className: "entry-type",
      textContent: `${type} · ${genre}`,
    }),
  );

  if (laurel) {
    const image = Object.assign(document.createElement("img"), laurel, {
      className: "entry-laurel",
    });
    meta.append(image);
  }

  entry.append(
    createLine("top"),
    meta,
    Object.assign(document.createElement("p"), {
      className: "entry-logline",
      textContent: logline,
    }),
    createLine("bottom"),
  );

  return entry;
};

const createSection = ({ label, entries }) => {
  const section = document.createElement("section");
  section.className = "film-section";

  const header = document.createElement("header");
  header.className = "section-header";
  header.append(
    Object.assign(document.createElement("span"), { textContent: label }),
  );

  section.append(header, ...entries.map(createEntry));
  return section;
};

const fragment = document.createDocumentFragment();
FILM_AND_TV_SECTIONS.forEach((section) =>
  fragment.appendChild(createSection(section)),
);
FILM_INDEX.append(fragment);
