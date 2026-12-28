// Shanto Engineering - simple catalog UI
// Data follows movie.schema.json / series.schema.json in this repo.
// Fictional sample titles only. No stream or download URLs.

const CATALOG = [
  { id:"movie-001", type:"movie", title:"The Last Lighthouse", year:2026,
    rating:8.4, quality:"FHD", genres:["Drama"], runtime:"1h 58m",
    language:"English", country:"United Kingdom", hue:210,
    overview:"A keeper and his daughter guard the last lighthouse on a storm coast, until a stranger arrives with the winter tide.",
    cast:["Example Actor","Example Actress"] },
  { id:"series-001", type:"series", title:"Monsoon City", year:2025,
    rating:8.9, quality:"4K", genres:["Thriller","Crime"], runtime:"2 Seasons",
    language:"Bengali", country:"Bangladesh", hue:160,
    overview:"A detective returns home as the monsoon floods the old city and an old case rises with the water.",
    cast:["Example Lead","Example Co-lead"],
    episodes:[
      { n:1, title:"First Rain", meta:"48m - 1 Jun 2025", overview:"The river rises and an old case reopens." },
      { n:2, title:"Old Streets", meta:"46m - 8 Jun 2025", overview:"A witness from ten years ago is found." },
      { n:3, title:"High Water", meta:"51m - 15 Jun 2025", overview:"The city locks down as the flood peaks." }
    ] },
  { id:"movie-002", type:"movie", title:"Paper Rocket", year:2025,
    rating:7.9, quality:"HD", genres:["Family","Comedy"], runtime:"1h 36m",
    language:"Bengali", country:"Bangladesh", hue:28,
    overview:"Two school friends build a paper rocket and enter the national science fair against every odd.",
    cast:["Example Kid","Example Teacher"] },
  { id:"movie-003", type:"movie", title:"Night Train to Sylhet", year:2024,
    rating:8.1, quality:"FHD", genres:["Romance","Drama"], runtime:"2h 04m",
    language:"Bengali", country:"Bangladesh", hue:265,
    overview:"Two strangers share one compartment, one night, and a story neither expected to tell.",
    cast:["Example Hero","Example Heroine"] },
  { id:"series-002", type:"series", title:"The Tea Garden", year:2026,
    rating:8.6, quality:"4K", genres:["Drama"], runtime:"1 Season",
    language:"Bengali", country:"Bangladesh", hue:110,
    overview:"Three generations fight to keep their tea garden alive through drought, debt and change.",
    cast:["Example Matriarch","Example Son"],
    episodes:[
      { n:1, title:"Dry Season", meta:"44m - 3 Jan 2026", overview:"The wells run low for the first time." },
      { n:2, title:"The Offer", meta:"47m - 10 Jan 2026", overview:"A buyer arrives with a price too good to trust." }
    ] },
  { id:"movie-004", type:"movie", title:"Goalkeeper", year:2025,
    rating:7.7, quality:"HD", genres:["Sport","Drama"], runtime:"1h 49m",
    language:"English", country:"India", hue:190,
    overview:"A village goalkeeper gets one trial, one match, and one last chance to be seen.",
    cast:["Example Player","Example Coach"] },
  { id:"series-003", type:"series", title:"Signal Lost", year:2026,
    rating:9.0, quality:"4K", genres:["Sci-Fi","Thriller"], runtime:"1 Season",
    language:"English", country:"United States", hue:230,
    overview:"A deep-space crew answers a signal that should not exist, from a ship lost forty years ago.",
    cast:["Example Captain","Example Engineer"],
    episodes:[
      { n:1, title:"The Signal", meta:"55m - 20 Feb 2026", overview:"A dead ship calls for help." },
      { n:2, title:"Echo", meta:"52m - 27 Feb 2026", overview:"The crew hears its own voices answer." }
    ] },
  { id:"movie-005", type:"movie", title:"The Baker of Old Dhaka", year:2024,
    rating:8.3, quality:"FHD", genres:["Comedy","Family"], runtime:"1h 42m",
    language:"Bengali", country:"Bangladesh", hue:45,
    overview:"A stubborn baker, a rival sweet shop, and a recipe worth fighting a whole street for.",
    cast:["Example Baker","Example Rival"] }
];

const $ = (id) => document.getElementById(id);
let activeGenre = "All";
let query = "";

const gradient = (item) =>
  `linear-gradient(160deg, hsl(${item.hue} 72% 42%), hsl(${(item.hue + 55) % 360} 78% 18%))`;

const metaLine = (item) =>
  `${item.year} &middot; <span class="star">&#9733; ${item.rating.toFixed(1)}</span> &middot; ${item.genres[0]}`;

function cardHTML(item) {
  return `
  <button class="card" data-id="${item.id}" aria-label="${item.title} details">
    <span class="poster" style="background:${gradient(item)}">
      <span class="quality">${item.quality}</span>
      <span class="poster-title">${item.title}</span>
    </span>
    <span class="card-title">${item.title}</span>
    <span class="card-meta">${metaLine(item)}${item.type === "series" ? " &middot; " + item.runtime : ""}</span>
  </button>`;
}

function matches(item) {
  const genreOk = activeGenre === "All" || item.genres.includes(activeGenre);
  const queryOk = item.title.toLowerCase().includes(query);
  return genreOk && queryOk;
}

function render() {
  const visible = CATALOG.filter(matches);
  const trending = [...visible].sort((a, b) => b.rating - a.rating).slice(0, 6);
  $("trendingRow").innerHTML = trending.map(cardHTML).join("");
  $("movieGrid").innerHTML = visible.filter(i => i.type === "movie").map(cardHTML).join("");
  $("seriesGrid").innerHTML = visible.filter(i => i.type === "series").map(cardHTML).join("");
  $("emptyState").hidden = visible.length > 0;
  $("trendingSection").hidden = trending.length === 0;
  document.querySelectorAll(".card").forEach(card =>
    card.addEventListener("click", () => openDetail(card.dataset.id)));
}

function renderHero() {
  const item = CATALOG.find(i => i.id === "series-001");
  $("hero").style.backgroundImage = gradient(item);
  $("hero").innerHTML = `
    <div class="hero-inner">
      <span class="hero-badge">#1 Trending</span>
      <h1>${item.title}</h1>
      <div class="hero-meta">${metaLine(item)}<span>${item.runtime}</span><span>${item.quality}</span></div>
      <p class="hero-overview">${item.overview}</p>
      <button class="btn btn-primary" id="heroBtn">View Details</button>
    </div>`;
  $("heroBtn").addEventListener("click", () => openDetail(item.id));
}

function renderChips() {
  const genres = ["All", ...new Set(CATALOG.flatMap(i => i.genres))];
  $("genreChips").innerHTML = genres.map(g =>
    `<button class="chip${g === activeGenre ? " active" : ""}" data-genre="${g}">${g}</button>`).join("");
  document.querySelectorAll(".chip").forEach(chip =>
    chip.addEventListener("click", () => { activeGenre = chip.dataset.genre; renderChips(); render(); }));
}

function openDetail(id) {
  const item = CATALOG.find(i => i.id === id);
  if (!item) return;
  const episodes = item.episodes ? `
    <div class="episodes"><h3>Episodes</h3>
      ${item.episodes.map(ep => `
        <div class="episode">
          <span class="episode-num">E${ep.n}</span>
          <div><strong>${ep.title}</strong><small>${ep.meta}</small><p>${ep.overview}</p></div>
        </div>`).join("")}
    </div>` : "";
  $("modalContent").innerHTML = `
    <div class="modal-hero" style="background:${gradient(item)}">
      <h2 id="modalTitle">${item.title}</h2>
    </div>
    <div class="modal-body">
      <div class="hero-meta">${metaLine(item)}<span>${item.runtime}</span><span>${item.quality}</span></div>
      <p>${item.overview}</p>
      <div class="facts">
        <div class="fact"><small>Type</small>${item.type === "movie" ? "Movie" : "Series"}</div>
        <div class="fact"><small>Genres</small>${item.genres.join(", ")}</div>
        <div class="fact"><small>Language</small>${item.language}</div>
        <div class="fact"><small>Country</small>${item.country}</div>
        <div class="fact"><small>Cast</small>${item.cast.join(", ")}</div>
      </div>
      ${episodes}
    </div>`;
  $("modalBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  $("modalBackdrop").hidden = true;
  document.body.style.overflow = "";
}

$("modalClose").addEventListener("click", closeDetail);
$("modalBackdrop").addEventListener("click", (e) => {
  if (e.target === $("modalBackdrop")) closeDetail();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
$("searchInput").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  render();
});

renderHero();
renderChips();
render();
