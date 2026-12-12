
// SAMPLE DATA ONLY.
// Replace the years, descriptions, photographs and links
// with information confirmed by the GES team.

const editions = [
  {
    year: "2025",
    edition: "EDITION",
    theme: "Official theme to be added",
    date: "Date to be confirmed",
    cover: "assets/images/ges-2025.jpg",
    description:
      "The story of this edition will be added using verified archival information, documenting its theme, events, participants and major highlights.",
    highlights: [
      {
        title: "Summit Highlights",
        description: "Add verified events and major activities from this edition."
      },
      {
        title: "Speakers & Sessions",
        description: "Add confirmed keynote speakers, panel discussions and sessions."
      },
      {
        title: "Achievements",
        description: "Add documented milestones and outcomes from this edition."
      }
    ],
    photos: [],
    resources: []
  },
  {
    year: "2024",
    edition: "EDITION",
    theme: "Official theme to be added",
    date: "Date to be confirmed",
    cover: "assets/images/ges-2024.jpg",
    description:
      "The story of this edition will be added using verified archival information, documenting its theme, events, participants and major highlights.",
    highlights: [
      {
        title: "Summit Highlights",
        description: "Add verified events and major activities from this edition."
      },
      {
        title: "Speakers & Sessions",
        description: "Add confirmed keynote speakers, panel discussions and sessions."
      },
      {
        title: "Achievements",
        description: "Add documented milestones and outcomes from this edition."
      }
    ],
    photos: [],
    resources: []
  },
  {
    year: "2023",
    edition: "EDITION",
    theme: "Official theme to be added",
    date: "Date to be confirmed",
    cover: "assets/images/ges-2023.jpg",
    description:
      "The story of this edition will be added using verified archival information, documenting its theme, events, participants and major highlights.",
    highlights: [
      {
        title: "Summit Highlights",
        description: "Add verified events and major activities from this edition."
      },
      {
        title: "Speakers & Sessions",
        description: "Add confirmed keynote speakers, panel discussions and sessions."
      },
      {
        title: "Achievements",
        description: "Add documented milestones and outcomes from this edition."
      }
    ],
    photos: [],
    resources: []
  }
];

// Safe text insertion for content rendered from the data above.
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// ARCHIVE CARDS

const editionGrid = document.getElementById("edition-grid");
const editionCount = document.getElementById("edition-count");
const searchInput = document.getElementById("edition-search");

function renderEditions(searchTerm = "") {
  const filtered = editions.filter(edition =>
    edition.year.toLowerCase().includes(searchTerm.toLowerCase())
  );

  editionCount.textContent =
    `${filtered.length} EDITION${filtered.length === 1 ? "" : "S"}`;

  if (filtered.length === 0) {
    editionGrid.innerHTML =
      `<p class="no-results">No editions found. Try another year.</p>`;
    return;
  }

  editionGrid.innerHTML = filtered.map(edition => `
    <article class="flip-card">
      <div class="flip-inner">

        <div class="card-face card-front">
          <div class="card-image-wrap">
            <div class="card-image-fallback">
              <strong>${escapeHTML(edition.year)}</strong>
              <span>ADD APPROVED EDITION PHOTOGRAPH</span>
            </div>
            <img
              class="card-image"
              src="${escapeHTML(edition.cover)}"
              alt="GES ${escapeHTML(edition.year)}"
            >
          </div>

          <div class="card-front-bottom">
            <div>
              <div class="card-year">${escapeHTML(edition.year)}</div>
              <span class="card-edition-label">GLOBAL ENTREPRENEURSHIP SUMMIT</span>
            </div>
            <button class="flip-trigger"
                    type="button"
                    aria-label="Flip ${escapeHTML(edition.year)} card">
              ↗
            </button>
          </div>
        </div>

        <div class="card-face card-back">
          <div>
            <span class="back-kicker">GLOBAL ENTREPRENEURSHIP SUMMIT</span>
            <h3>GES ${escapeHTML(edition.year)}</h3>
            <p>${escapeHTML(edition.theme)}</p>
            <p>Discover the edition's highlights, experiences and memories.</p>
          </div>

          <a class="explore-link"
             href="?edition=${encodeURIComponent(edition.year)}">
            <span>EXPLORE EDITION</span>
            <span>↗</span>
          </a>
        </div>

      </div>
    </article>
  `).join("");

  // Hide missing images so the designed fallback is visible.
  editionGrid.querySelectorAll(".card-image").forEach(img => {
    img.addEventListener("error", () => {
      img.style.display = "none";
    });
  });
}

renderEditions();

searchInput.addEventListener("input", event => {
  renderEditions(event.target.value.trim());
});

// Touch-friendly flip button.
editionGrid.addEventListener("click", event => {
  const button = event.target.closest(".flip-trigger");
  if (!button) return;

  const card = button.closest(".flip-card");
  card.classList.toggle("is-flipped");
});

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

// IMAGE FALLBACKS FOR THE MAIN PAGE

document.querySelectorAll(
  ".hero-image, .memory img"
).forEach(img => {
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
});

// INDIVIDUAL EDITION VIEW

function renderEditionPage() {
  const params = new URLSearchParams(window.location.search);
  const requestedYear = params.get("edition");

  if (!requestedYear) return;

  const edition = editions.find(item => item.year === requestedYear);

  document.getElementById("archive-view").hidden = true;
  document.getElementById("edition-view").hidden = false;

  if (!edition) {
    document.getElementById("edition-view").innerHTML = `
      <section class="section-shell" style="padding-top:100px;padding-bottom:100px">
        <p class="eyebrow">GES ARCHIVE</p>
        <h1 style="font-family:Georgia,serif;font-size:48px">
          Edition not found.
        </h1>
        <p style="margin-top:20px;color:#817568">
          This edition has not been added to the archive yet.
        </p>
        <a class="back-link" href="index.html">← BACK TO ARCHIVE</a>
      </section>
    `;
    return;
  }

  document.title = `GES ${edition.year} | GES Archive`;

  document.getElementById("detail-year").textContent =
    `GES ${edition.year}`;

  document.getElementById("detail-theme").textContent =
    edition.theme;

  document.getElementById("detail-date").textContent =
    `IIT Kharagpur · ${edition.date}`;

  document.getElementById("detail-description").textContent =
    edition.description;

  const cover = document.getElementById("detail-cover");
  cover.src = edition.cover;
  cover.alt = `GES ${edition.year} cover`;
  cover.addEventListener("error", () => {
    cover.style.display = "none";
  });

  // Highlights
  document.getElementById("detail-highlights").innerHTML =
    edition.highlights.length
      ? edition.highlights.map((item, index) => `
          <article class="detail-highlight">
            <span>0${index + 1}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
          </article>
        `).join("")
      : `<p class="gallery-empty">Edition highlights will be added soon.</p>`;

  // Gallery
  const gallery = document.getElementById("detail-gallery");

  gallery.innerHTML = edition.photos.length
    ? edition.photos.map(photo => `
        <figure>
          <img src="${escapeHTML(photo.src)}"
               alt="${escapeHTML(photo.alt || "GES event photograph")}"
               loading="lazy">
        </figure>
      `).join("")
    : `<p class="gallery-empty">
         Approved photographs for this edition will be added here.
       </p>`;

  gallery.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.closest("figure").style.display = "none";
    });
  });

  // Resources
  const resources = document.getElementById("detail-resources");

  resources.innerHTML = edition.resources.length
    ? edition.resources.map(resource => `
        <a class="resource-row"
           href="${escapeHTML(resource.url)}"
           target="_blank"
           rel="noopener noreferrer">
          <span>${escapeHTML(resource.title)}</span>
          <span>↗</span>
        </a>
      `).join("")
    : `<p class="resource-empty">
         Official brochures, reports and links will be added when available.
       </p>`;
}

renderEditionPage();

// SCROLL REVEAL ANIMATIONS

const revealTargets = document.querySelectorAll(
  ".intro-content, .section-heading, .flip-card, " +
  ".memories-heading, .memory, .detail-highlight, " +
  ".detail-intro, .detail-gallery figure"
);

revealTargets.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealTargets.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach(element => {
    element.classList.add("visible");
  });
}
