const heslo = document.getElementById("heslo");
const hesloZnovu = document.getElementById("heslo-znovu");
const arrow = document.querySelector(".arrow");

// heslo
if (heslo && hesloZnovu) {
  const validateMatch = () => {
    const v1 = heslo.value;
    const v2 = hesloZnovu.value;

    heslo.classList.remove("input-valid", "input-invalid");
    hesloZnovu.classList.remove("input-valid", "input-invalid");

    if (v1 === "" && v2 === "") {
      return;
    }

    if (v1 === v2) {
      heslo.classList.add("input-valid");
      hesloZnovu.classList.add("input-valid");
    } else {
      heslo.classList.add("input-invalid");
      hesloZnovu.classList.add("input-invalid");
    }
  };

  heslo.addEventListener("input", validateMatch);
  hesloZnovu.addEventListener("input", validateMatch);
}

// ŠIPKA
if (arrow) {
  window.addEventListener(
    "scroll",
    () => {
      arrow.classList.toggle("show", window.scrollY >= 600);
    },
    { passive: true },
  );

  arrow.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

//API

const filter = document.getElementById("vyber");
const searchResultTarget = document.getElementById("search-results");

// Pokud existuje select, dám listener
if (filter) {
  filter.addEventListener("change", choose);
}

function choose() {
  const q = filter.value;

  // "Vyberte" = nic
  if (q === "") {
    searchResultTarget.innerHTML = "";
    return;
  }

  // Fetch pro vyhledávané slovo
  fetch("https://api.tvmaze.com/search/shows?q=" + q)
    .then((response) => {
      if (!response.ok) throw new Error("API chyba");
      return response.json();
    })
    .then((data) => {
      if (!data.length) {
        searchResultTarget.innerHTML = "<p>Žádné výsledky.</p>";
        return;
      }
      const results = data;

      // Vymažeme předchozí nalezené filmy
      searchResultTarget.innerHTML = "";
      results.forEach((film) => {
        const item = document.createElement("div");
        item.className = "film-item";
        const img = document.createElement("img");
        img.src =
          film.show.image?.medium ??
          "https://via.placeholder.com/210x295?text=Bez+obrazku";
        img.alt = film.show.name;
        item.appendChild(img);
        searchResultTarget.appendChild(item);
      });
    })
    .catch((error) => {
      console.error("Chyba při komunikaci s API:", error);
    });
}
