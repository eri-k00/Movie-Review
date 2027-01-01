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
//regexi

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    let kaGabime = false;

    if (!/^[A-Za-zËëÇç ]{3,}$/.test(name)) {
      document.getElementById("nameError").textContent =
        "Name must contain at least 3 letters.";
      kaGabime = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("emailError").textContent =
        "Email address is not valid.";
      kaGabime = true;
    }

    if (!/^.{8,}$/.test(password)) {
      document.getElementById("passwordError").textContent =
        "Password must contain at least 8 characters.";
      kaGabime = true;
    }

    if (!kaGabime) {
      document.getElementById("successMessage").textContent =
        "Registration successful!";

      registerForm.reset();
    }
  });
}
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("change", function () {
  document.body.classList.toggle("light", themeToggle.checked);
});
