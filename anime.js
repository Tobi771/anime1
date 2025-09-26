function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Search functionality (unchanged)
const searchIcon = document.getElementById("searchIcon");
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchIcon.addEventListener("click", () => {
  searchBox.style.display = "flex";
  searchInput.focus();
});

closeSearch.addEventListener("click", () => {
  searchBox.style.display = "none";
  searchInput.value = "";
});

// When user presses Enter inside the search input
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      // Redirect to your own search page
      window.location.href = `error.html?q=${encodeURIComponent(query)}`;
    }
  }
});

///////////////////////////
document.addEventListener("DOMContentLoaded", () => {
  // existing toggleMenu function (keeps current behavior)
  window.toggleMenu = function () {
    document.getElementById("navLinks").classList.toggle("show");
  };

  const navLinks = document.getElementById("navLinks");

  // Add click toggle behavior for li items that contain .dropdown
  document.querySelectorAll("#navLinks > li").forEach((li) => {
    const dropdown = li.querySelector(".dropdown");
    const link = li.querySelector("a");

    if (dropdown && link) {
      // If parent link is just a '#', or you want click to open submenu on mobile:
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 850) {
          // Prevent navigation for parent items and toggle open state
          e.preventDefault();
          li.classList.toggle("open");
        }
      });
    }
  });

  // Optional: close mobile menu + close open dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    const isInsideMenu =
      navLinks.contains(e.target) || e.target.closest(".menu-toggle");
    if (!isInsideMenu && window.innerWidth <= 850) {
      document.getElementById("navLinks").classList.remove("show");
      document
        .querySelectorAll("#navLinks li.open")
        .forEach((item) => item.classList.remove("open"));
    }
  });

  // Clean up classes when resizing to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      document.getElementById("navLinks").classList.remove("show");
      document
        .querySelectorAll("#navLinks li.open")
        .forEach((item) => item.classList.remove("open"));
    }
  });
});
1;

// ✅ Highlight parent only
document.addEventListener("DOMContentLoaded", function () {
  let currentPage = window.location.pathname.split("/").pop();
  if (!currentPage) currentPage = "index.html"; // root is home

  // Remove all old active states
  document
    .querySelectorAll(".nav-links a")
    .forEach((a) => a.classList.remove("active"));

  // Case 1: Home
  if (currentPage === "index.html") {
    const homeLink = document.querySelector('.nav-links a[href="index.html"]');
    if (homeLink) homeLink.classList.add("active");
    return;
  }

  // Case 2: Dropdowns
  document.querySelectorAll(".nav-links li").forEach((li) => {
    const parentLink = li.querySelector(':scope > a[href="#"]');
    const childLinks = li.querySelectorAll(".dropdown a");

    childLinks.forEach((child) => {
      let href = child.getAttribute("href");
      if (!href) return;

      let linkPage = href.split("/").pop().split("?")[0].split("#")[0];
      if (!linkPage) linkPage = "index.html";

      if (linkPage === currentPage && parentLink) {
        parentLink.classList.add("active"); // ✅ only parent is red
      }
    });
  });
});

//////////////////////box////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.getElementById("heroDropdown");
  const btn = document.getElementById("heroDropBtn");
  const selectedText = dropdown.querySelector(".hero-selected");
  const items = dropdown.querySelectorAll("li");
  const caret = btn.querySelector(".hero-caret");
  console.log(btn);

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  items.forEach((li) => {
    li.addEventListener("click", () => {
      items.forEach((i) => i.classList.remove("active"));
      li.classList.add("active");
      selectedText.textContent = li.textContent;
      dropdown.classList.remove("open");
    });
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) dropdown.classList.remove("open");
  });

  // Keep video looping
  const v = document.getElementById("heroVideo");
  v.addEventListener("ended", () => {
    v.currentTime = 0;
    v.play();
  });
});

///////////////////////////////////////
// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "flex"; // show button
  } else {
    backToTop.style.display = "none"; // hide button
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
