/* =========================================================
   DESTINATION CARDS, SEARCH AND FILTER
   Used on: index.html (popular only) and destinations.html (all + search)
   Reads the list from data.js, so data.js must load first.
   ========================================================= */
(function () {
  const grid = document.getElementById("destinationGrid");
  if (!grid) return; // page has no grid

  const searchInput = document.getElementById("search"); // only on destinations.html
  const regionSelect = document.getElementById("region"); // only on destinations.html
  const emptyMessage = document.getElementById("emptyMessage");
  const popularOnly = grid.dataset.popular === "true"; // set in index.html

  const formatNaira = (amount) => `₦${amount.toLocaleString("en-NG")}`;

  // Build one card
  function cardHTML(place) {
    const background = place.image
      ? `url('assets/images/${place.image}') center / cover`
      : `linear-gradient(135deg, ${place.colors[0]}, ${place.colors[1]})`;

    return `
      <article class="card">
        <div class="card-visual" style="background: ${background}">
          <span>${place.name}</span>
        </div>
        <div class="card-body">
          <p class="card-country">${place.country} · ${place.region}</p>
          <p class="card-desc">${place.description}</p>
                   ${
                     popularOnly
                       ? ""
                       : `<a class="btn btn-small btn-secondary" href="booking.html?destination=${encodeURIComponent(place.name)}">Book now</a>`
                   }
        </div>
      </article>`;
  }

  // Draw a list of destinations into the grid
  function render(list) {
    grid.innerHTML = list.map(cardHTML).join("");
    if (emptyMessage) emptyMessage.hidden = list.length > 0;
  }

  // Apply popular / search / region rules, then draw
  function update() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const region = regionSelect ? regionSelect.value : "all";

    const results = destinations
      .filter((place) => !popularOnly || place.popular)
      .filter((place) => region === "all" || place.region === region)
      .filter((place) =>
        `${place.name} ${place.country}`.toLowerCase().includes(query),
      );

    render(results);
  }

  if (searchInput) searchInput.addEventListener("input", update);
  if (regionSelect) regionSelect.addEventListener("change", update);

  // The home page search box sends people here: destinations.html?q=dubai
  const startQuery = new URLSearchParams(location.search).get("q");
  if (startQuery && searchInput) searchInput.value = startQuery;

  update();
})();
