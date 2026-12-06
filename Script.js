
const mangaList = [
  {
    id: 1,
    title: "Solo Leveling",
    author: "Chugong",
    genre: ["Action", "Fantasy"],
    status: "Completed",
    image: "https://placehold.co/300x420/171717/ffffff?text=Solo+Leveling",
    description: "A weak hunter gets a mysterious chance to grow stronger and change his destiny."
  },
  {
    id: 2,
    title: "One Piece",
    author: "Eiichiro Oda",
    genre: ["Adventure", "Fantasy"],
    status: "Ongoing",
    image: "https://placehold.co/300x420/171717/ffffff?text=One+Piece",
    description: "Follow Monkey D. Luffy and his crew on their adventure to find the legendary treasure."
  },
  {
    id: 3,
    title: "Jujutsu Kaisen",
    author: "Gege Akutami",
    genre: ["Action", "Supernatural"],
    status: "Completed",
    image: "https://placehold.co/300x420/171717/ffffff?text=Jujutsu+Kaisen",
    description: "A student enters the world of curses and supernatural battles."
  },
  {
    id: 4,
    title: "Blue Lock",
    author: "Muneyuki Kaneshiro",
    genre: ["Sports", "Drama"],
    status: "Ongoing",
    image: "https://placehold.co/300x420/171717/ffffff?text=Blue+Lock",
    description: "Young football players compete to become Japan's greatest striker."
  },
  {
    id: 5,
    title: "The Fragrant Flower Blooms with Dignity",
    author: "Saka Mikami",
    genre: ["Romance", "Drama"],
    status: "Ongoing",
    image: "https://placehold.co/300x420/171717/ffffff?text=Fragrant+Flower",
    description: "A gentle story about two students from very different schools."
  }
];

const mangaContainer = document.getElementById("manga-container");
const searchInput = document.getElementById("search-input");
const genreButtons = document.querySelectorAll("[data-genre]");

let selectedGenre = "All";

function displayManga(manga) {
  if (!mangaContainer) return;

  mangaContainer.innerHTML = "";

  if (manga.length === 0) {
    mangaContainer.innerHTML =
      '<p class="empty-message">No manga found.</p>';
    return;
  }

  manga.forEach(item => {
    const card = document.createElement("article");
    card.className = "manga-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title} cover" loading="lazy">
      <div class="manga-info">
        <h3>${item.title}</h3>
        <p>${item.author}</p>
        <span class="manga-status">${item.status}</span>
        <button class="details-btn" data-id="${item.id}">
          Details
        </button>
      </div>
    `;

    mangaContainer.appendChild(card);
  });
}

function filterManga() {
  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const filtered = mangaList.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm) ||
      item.author.toLowerCase().includes(searchTerm);

    const matchesGenre =
      selectedGenre === "All" ||
      item.genre.some(
        genre => genre.toLowerCase() === selectedGenre.toLowerCase()
      );

    return matchesSearch && matchesGenre;
  });

  displayManga(filtered);
}

function showMangaDetails(id) {
  const manga = mangaList.find(item => item.id === Number(id));
  if (!manga) return;

  const modal = document.getElementById("manga-modal");
  const modalContent = document.getElementById("modal-content");

  if (!modal || !modalContent) {
    alert(
      `${manga.title}\n\nAuthor: ${manga.author}\nStatus: ${manga.status}\n\n${manga.description}`
    );
    return;
  }

  modalContent.innerHTML = `
    <img src="${manga.image}" alt="${manga.title} cover">
    <h2>${manga.title}</h2>
    <p><strong>Author:</strong> ${manga.author}</p>
    <p><strong>Status:</strong> ${manga.status}</p>
    <p><strong>Genres:</strong> ${manga.genre.join(", ")}</p>
    <p>${manga.description}</p>
    <button id="read-manga-btn">Read Manga</button>
  `;

  modal.classList.add("active");

  const readButton = document.getElementById("read-manga-btn");

  if (readButton) {
    readButton.addEventListener("click", () => {
      alert("Chapter links will be added when you upload your manga chapters.");
    });
  }
}

if (searchInput) {
  searchInput.addEventListener("input", filterManga);
}

genreButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedGenre = button.dataset.genre || "All";

    genreButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    filterManga();
  });
}

if (mangaContainer) {
  mangaContainer.addEventListener("click", event => {
    const button = event.target.closest(".details-btn");

    if (button) {
      showMangaDetails(button.dataset.id);
    }
  });
}

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("manga-modal");

if (closeModal && modal) {
  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });
}

if (modal) {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
}

displayManga(mangaList);
                                     
