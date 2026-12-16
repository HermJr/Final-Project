const API_KEY = "C0F710a4";
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

searchForm.addEventListener("submit", (movies) => {
  movies.preventDefault();
  const movie = searchInput.value.trim();
  if (movie) {
    fetchMovies(movie);
  }
});

function showSkeletons() {
  const skeletons = Array(10)
    .fill(0)
    .map(
      () => `
    <div class="movie-card movie-card--skeleton">
      <div class="movie-card__img movie-card__img--skeleton"></div>
      <div class="movie-card__title movie-card__title--skeleton"></div>
      <div class="movie-card__year movie-card__year--skeleton"></div>
    </div>
  `,
    )
    .join("");

  moviesGrid.innerHTML = skeletons;
}

async function fetchMovies(dogs) {
  showSkeletons();

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${dogs}`,
  );
  const data = await res.json();

  if (data.Response === "True") {
    currentMovies = data.Search;
    resultsInfo.textContent = `Showing: ${dogs}`;
    sortSelect.value = "default";
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${dogs}`;
    moviesGrid.innerHTML = "<p> No movies found.</P>";
    currentMovies = [];
  }
}

function displayMovies(movies) {
  const movieResults = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";

      return `
      <div class="movie-card">
        ${
          poster
            ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">`
            : `<div class="movie-card__poster-placeholder">
          Movie Poster<br>Not Available
          </div>`
        }
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>
    `;
    })
    .join("");

  moviesGrid.innerHTML = movieResults;

  moviesGrid.querySelectorAll(".movie-card__img").forEach((img) => {
    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");

      placeholder.className = "movie-card__poster-placeholder";
      placeholder.innerHTML = "Movie Poster<br>Not Available";
      img.replaceWith(placeholder);
    });
  });
}

sortSelect.addEventListener("change", (event) => {
  sortMovies(event.target.value);
});

function sortMovies(sortType) {
  if (currentMovies.length === 0) return;
  let sortMovies = [...currentMovies];

  if (sortType === "a-z") {
    sortMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortType === "z-a") {
    sortMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortType === "newest") {
    sortMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
  } else if (sortType === "oldest") {
    sortMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
  }

  displayMovies(sortMovies);
}
