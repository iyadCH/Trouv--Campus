const items = [
  {
    id: "TRV-00248", title: "Portefeuille noir", status: "trouve",
    statusLabel: "TROUVÉ", location: "Bibliothèque centrale", date: "24 nov. 2026",
    category: "Accessoires", description: "Portefeuille en cuir noir avec plusieurs cartes à l’intérieur.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "TRV-00247", title: "Écouteurs sans fil", status: "perdu",
    statusLabel: "PERDU", location: "Amphithéâtre B", date: "23 nov. 2026",
    category: "Électronique", description: "Boîtier d’écouteurs blancs, sans marque visible.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "TRV-00246", title: "Sac à dos bleu", status: "trouve",
    statusLabel: "TROUVÉ", location: "Cafétéria", date: "22 nov. 2026",
    category: "Sacs", description: "Sac à dos bleu avec un ordinateur et un cahier.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "TRV-00245", title: "Clé avec porte-clés", status: "perdu",
    statusLabel: "PERDU", location: "Bâtiment A", date: "21 nov. 2026",
    category: "Clés", description: "Clé simple avec porte-clés en forme de ballon de foot.",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=900&q=85"
  }
];

const grid = document.querySelector("#listingGrid");
const searchInput = document.querySelector("#searchInput");
const locationSearch = document.querySelector("#locationSearch");
const categoryFilter = document.querySelector("#categoryFilter");
const sortFilter = document.querySelector("#sortFilter");
const resultCount = document.querySelector("#resultCount");
let activeStatus = "tous";

function renderItems() {
  const term = searchInput.value.trim().toLocaleLowerCase("fr");
  const location = locationSearch.value;
  const category = categoryFilter.value;
  let visible = items.filter(item => {
    const matchesTerm = `${item.title} ${item.description} ${item.location} ${item.id}`.toLocaleLowerCase("fr").includes(term);
    return matchesTerm &&
      (activeStatus === "tous" || item.status === activeStatus) &&
      (!location || item.location === location) &&
      (!category || item.category === category);
  });

  if (sortFilter.value === "old") visible = [...visible].reverse();

  resultCount.textContent = `${String(visible.length).padStart(2, "0")} ENREGISTREMENT${visible.length > 1 ? "S" : ""}`;

  if (!visible.length) {
    grid.innerHTML = '<div class="no-results">Aucun objet ne correspond à votre recherche.</div>';
    return;
  }

  grid.innerHTML = visible.map(item => `
    <article class="item-card">
      <div class="item-image-wrap">
        <img class="item-image" src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="status-tag ${item.status === "trouve" ? "status-found" : "status-lost"}">${item.statusLabel}</span>
      </div>
      <div class="item-meta"><strong>N° ${item.id}</strong><span>${item.date}</span></div>
      <div class="item-body">
        <h3>${item.title}</h3>
        <p class="item-location">⌖ &nbsp;${item.location}</p>
        <p class="item-description">${item.description}</p>
        <a class="item-link" href="#" data-item="${item.id}">Voir la fiche&nbsp; →</a>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    activeStatus = button.dataset.status;
    renderItems();
  });
});

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderItems();
});
[searchInput, locationSearch, categoryFilter, sortFilter].forEach(control => {
  control.addEventListener("input", renderItems);
  control.addEventListener("change", renderItems);
});

document.querySelectorAll("[data-filter-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeStatus = link.dataset.filterLink;
    document.querySelectorAll(".filter-chip").forEach(b => {
      b.classList.toggle("selected", b.dataset.status === activeStatus);
    });
    renderItems();
  });
});

const authDialog = document.querySelector("#authDialog");
document.querySelectorAll("[data-auth]").forEach(button => {
  button.addEventListener("click", () => {
    const register = button.dataset.auth === "register";
    document.querySelector("#dialogTitle").textContent = register ? "Créer un compte" : "Se connecter";
    document.querySelector("#dialogText").textContent = "Cette partie sera développée après la première version du catalogue. La publication d'une annonce nécessitera un compte.";
    authDialog.showModal();
  });
});
document.querySelector("#dialogOk").addEventListener("click", () => authDialog.close());

const navToggle = document.querySelector(".nav-toggle");
navToggle.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

grid.addEventListener("click", event => {
  const link = event.target.closest("[data-item]");
  if (!link) return;
  event.preventDefault();
  const item = items.find(entry => entry.id === link.dataset.item);
  if (item) {
    document.querySelector("#dialogTitle").textContent = item.title;
    document.querySelector("#dialogText").textContent = `${item.id} · ${item.statusLabel} · ${item.location} · ${item.date}. ${item.description}`;
    authDialog.showModal();
  }
});

renderItems();
