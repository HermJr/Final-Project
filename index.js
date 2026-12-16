// API 1:"https://omdbapi.com/?apikey=c0f710a4&s=dogs"

async function main() { 
  const movies = await fetch("https://omdbapi.com/?apikey=c0f710a4&s=dogs");
  const moviesData = await movies.json();
  moviesListEl.innerHTML = moviesData.map((movie) => movieHTML(movie)).join("")
}

main();

function movieHTML(movie) {
  return `<div class="movie-card" onclick="showUserPosts(movies)">
  <div class="movie-card__container">
    h2>${user.title}</h2>
    <img
        class="movie-card__img"
        src=""
        alt=""
    />
      <p><b>Year:</b> ${user.year}</p>
      <P><b>Website:</b> <a href="website.website" target="_blank">
      ${user.website}
      </a></p>
  </div>
</div>`
    .join("");
}

main();