const searchInput = document.querySelector("#movieSearch");

if (searchInput) {
  const movieCards = document.querySelectorAll(".movie-card");
  const noResults = document.querySelector("#noResults");

  searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();
    let visibleMovies = 0;

    movieCards.forEach(function (card) {
      const movieName = card.querySelector("h3").textContent.toLowerCase();

      if (movieName.includes(searchText)) {
        card.style.display = "block";
        visibleMovies++;
      } else {
        card.style.display = "none";
      }
    });

    if (visibleMovies === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  });
}
const readMoreButtons = document.querySelectorAll(".readmore-button");

readMoreButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const description = button.previousElementSibling;

    if (getComputedStyle(description).display === "none") {
      description.style.display = "block";
      button.textContent = "Read Less";
    } else {
      description.style.display = "none";
      button.textContent = "Read More";
    }
  });
});

// Movie slider

const movies = [
  {
    title: "The Odyssey",
    description: "A fantasy action movie about war in ancient Greece.",
    image: "images/TheOdyssey.jpg",
    alt: "The Odyssey movie poster",
  },
  {
    title: "100 Days of Deception",
    description: "A Korean historical spy-romance series set in 1932.",
    image: "images/100Days.jpg",
    alt: "100 Days of Deception poster",
  },
  {
    title: "Spider-Man: Brand New Day",
    description: "A superhero action movie about Peter Parker.",
    image: "images/SpiderMan.jpg",
    alt: "Spider-Man movie poster",
  },
  {
    title: "The Blue Road",
    description: "A Korean-Japanese crime thriller series.",
    image: "images/TheBlueRoad.jpg",
    alt: "The Blue Road movie poster",
  },
];

const slideImage = document.querySelector("#slideImage");
const slideTitle = document.querySelector("#slideTitle");
const slideDescription = document.querySelector("#slideDescription");

const nextButton = document.querySelector("#nextMovie");
const previousButton = document.querySelector("#previousMovie");

let currentMovie = 0;

function showMovie() {
  slideImage.src = movies[currentMovie].image;
  slideImage.alt = movies[currentMovie].alt;
  slideTitle.textContent = movies[currentMovie].title;
  slideDescription.textContent = movies[currentMovie].description;
}

if (
  slideImage &&
  slideTitle &&
  slideDescription &&
  nextButton &&
  previousButton
) {
  nextButton.addEventListener("click", function () {
    currentMovie++;

    if (currentMovie >= movies.length) {
      currentMovie = 0;
    }

    showMovie();
  });

  previousButton.addEventListener("click", function () {
    currentMovie--;

    if (currentMovie < 0) {
      currentMovie = movies.length - 1;
    }

    showMovie();
  });
}
