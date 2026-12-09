(function () {
  const form = document.querySelector(".trip-form");
  if (!form) return;

  const toSelect = document.getElementById("tripTo");
  const departure = document.getElementById("departure");
  const returnDate = document.getElementById("returnDate");
  const today = new Date().toLocaleDateString("en-CA");

  // Return date only works for a round trip

  form
    .querySelectorAll('input[name="trip"]')
    .forEach((radio) => radio.addEventListener("change", updateReturn));

  // No past dates, and return can never be before departure
  departure.min = today;
  returnDate.min = today;
  departure.addEventListener("change", () => {
    returnDate.min = departure.value || today;
  });

  // Fill the "To" list from data.js (only if data.js loaded)
  if (typeof destinations !== "undefined") {
    toSelect.innerHTML = destinations
      .map((place) => `<option>${place.name}</option>`)
      .join("");
  } else {
    console.error("data.js must load before search-panel.js");
  }
})();
