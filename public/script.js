const movieContainer = document.getElementById("movies");

// LOAD POPULAR MOVIES
async function loadPopular() {
  const res = await fetch("/api/popular");
  const data = await res.json();

  showMovies(data.data);
}

// SEARCH MOVIE
async function searchMovie() {
  const query = document.getElementById("searchInput").value;
  if (!query) return alert("Masukkan judul film");

  const res = await fetch(`/api/search?q=${query}`);
  const data = await res.json();

  showMovies(data.data);
}

// DISPLAY MOVIES
function showMovies(movies) {
  movieContainer.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" />
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.vote_average}</p>
    `;

    movieContainer.appendChild(card);
  });
}

// AUTO LOAD
loadPopular();
