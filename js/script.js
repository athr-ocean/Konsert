document.addEventListener("DOMContentLoaded", () => {
  const toggleTheme = document.getElementById("toggleTheme");
  const backToTop = document.getElementById("backToTop");
  const searchInput = document.getElementById("searchInput");
  let searchTimeout = null;

  const setTheme = (dark) => {
    document.body.classList.toggle("dark", dark);
    toggleTheme.innerHTML = dark ? "☀️" : "🌙";
    localStorage.setItem("darkMode", dark);
  };

  const stored = localStorage.getItem("darkMode") === "true";
  setTheme(stored);

  toggleTheme.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    setTheme(dark);
  });

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchTimeout); // debounce
      searchTimeout = setTimeout(() => {
        const query = e.target.value.trim().toLowerCase();
        const videos = document.querySelectorAll("main .video");

        if (!query) {
          videos.forEach((video) => {
            video.style.display = "";
          });
        } else {
          videos.forEach((video) => {
            const titleElem = video.querySelector("h3");
            const descElem = video.querySelector("p");

            const titleText = titleElem
              ? titleElem.textContent.toLowerCase()
              : "";
            const descText = descElem ? descElem.textContent.toLowerCase() : "";

            if (titleText.includes(query) || descText.includes(query)) {
              video.style.display = "";
            } else {
              video.style.display = "none";
            }
          });
        }
      }, 250);
    });
  }
});
