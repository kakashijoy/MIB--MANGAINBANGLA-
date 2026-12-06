
// MIB — Manga in Bangla

const mangaList = [
  {
    id: 1,
    title: "I have a secret",
    author: "Yoru Sumino,",
    genre: ["Drama", "Romance", "Supernatural", "slice of life"],
    status: "ongoing",
    image: "https://placehold.co/400x550/21152e/ffffff?text=i+have+a+secret",
    description: "Five high school classmates hold secrets close to their hearts—hidden talents, unspoken feelings, and buried pain. As they collide with each other on the path to growing up, they might jostle some of those secrets free. From Yoru Sumino, acclaimed author of I Want to Eat Your Pancreas and I Had That Same Dream Again comes a gentle, intriguing tale about love, life, and the things we leave unsaid. Source: Seven Seas Entertainment",
    chapters: "2 Chapters",
chapterUrl: "https://drive.google.com/drive/folders/1YSp42S0muSAlL0XiCsdBibNn8FF3yh8c"
  },
  {
    id: 2,
    title: "One Piece",
    author: "Eiichiro Oda",
    genre: ["Adventure", "Action"],
    status: "Ongoing",
    image: "https://placehold.co/400x550/21152e/ffffff?text=One+Piece",
    description: "Join Luffy and his crew on an unforgettable adventure.",
    chapters: "Ongoing"
  },
  {
    id: 3,
    title: "Jujutsu Kaisen",
    author: "Gege Akutami",
    genre: ["Action", "Fantasy"],
    status: "Completed",
    image: "https://placehold.co/400x550/21152e/ffffff?text=Jujutsu+Kaisen",
    description: "A student enters a dangerous world of curses and sorcerers.",
    chapters: "271 Chapters"
  },
  {
    id: 4,
    title: "Blue Lock",
    author: "Muneyuki Kaneshiro",
    genre: ["Drama", "Sports"],
    status: "Ongoing",
    image: "https://placehold.co/400x550/21152e/ffffff?text=Blue+Lock",
    description: "Young football players compete to become the world's greatest striker.",
    chapters: "Ongoing"
  },
  {
    id: 5,
    title: "The Fragrant Flower Blooms with Dignity",
    author: "Saka Mikami",
    genre: ["Romance", "Drama"],
    status: "Ongoing",
    image: "https://placehold.co/400x550/21152e/ffffff?text=Fragrant+Flower",
    description: "A heartwarming story about two students from different schools.",
    chapters: "Ongoing"
  }
];

// HTML elements

const mangaGrid = document.getElementById("manga-grid");
const searchInput = document.getElementById("search-input");
const genreFilter = document.getElementById("genre-filter");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");

const modal = document.getElementById("manga-modal");
const modalCover = document.getElementById("modal-cover");
const modalTitle = document.getElementById("modal-title");
const modalGenre = document.getElementById("modal-genre");
const modalDescription = document.getElementById("modal-description");
const modalChapters = document.getElementById("modal-chapters");

const closeModalButton = document.getElementById("close-modal");
const readButton = document.getElementById("read-button");
const readerMessage = document.getElementById("reader-message");
const chapterFrame = document.getElementById("chapter-frame");
let currentManga = null;

// Footer year

document.getElementById("year").textContent =
  new Date().getFullYear();

// Display manga cards

function displayManga(list) {
  mangaGrid.innerHTML = "";

  resultCount.textContent =
    `${list.length} ${list.length === 1 ? "title" : "titles"}`;

  emptyState.hidden = list.length !== 0;

  list.forEach(manga => {
    const card = document.createElement("article");

    card.className = "manga-card";

    card.innerHTML = `
      <img
        src="${manga.image}"
        alt="${manga.title} cover"
        loading="lazy"
      >

      <div class="manga-info">
        <h3>${manga.title}</h3>
        <p>${manga.author}</p>
        <span class="manga-status">${manga.status}</span>
        <button class="details-btn" data-id="${manga.id}">
          View Details
        </button>
      </div>
    `;

    mangaGrid.appendChild(card);
  });
}

// Search and genre filtering

function filterManga() {
  const search = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;

  const filtered = mangaList.filter(manga => {
    const matchesSearch =
      manga.title.toLowerCase().includes(search) ||
      manga.author.toLowerCase().includes(search);

    const matchesGenre =
      selectedGenre === "all" ||
      manga.genre.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  displayManga(filtered);
}

searchInput.addEventListener("input", filterManga);
genreFilter.addEventListener("change", filterManga);

// Open manga details

function openMangaDetails(id) {
  const manga = mangaList.find(item => item.id === Number(id));

  if (!manga) return;
currentManga = manga;
chapterFrame.hidden = true;
chapterFrame.src = "";
  modalCover.style.backgroundImage =
    `url("${manga.image}")`;

  modalTitle.textContent = manga.title;
  modalGenre.textContent = manga.genre.join(" • ");
  modalDescription.textContent = manga.description;
  modalChapters.textContent = manga.chapters;

  readerMessage.hidden = true;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

// Manga card button click

mangaGrid.addEventListener("click", event => {
  const button = event.target.closest(".details-btn");

  if (button) {
    openMangaDetails(button.dataset.id);
  }
});

// Close modal

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalButton.addEventListener("click", closeModal);

document.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Chapter button

readButton.addEventListener("click", () => {
  if (!currentManga || !currentManga.chapterUrl) {
    readerMessage.textContent = "Chapter not available yet.";
    readerMessage.hidden = false;
    return;
  }

  readerMessage.hidden = true;
  chapterFrame.src = currentManga.chapterUrl;
  chapterFrame.hidden = false;
});
// Initial display

displayManga(mangaList);
