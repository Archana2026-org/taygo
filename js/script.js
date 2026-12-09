/* =========================
   Load an HTML component into a container
   ========================= */

async function loadComponent(url, container) {
  if (!container) return false;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Could not load ${url}`);
    }

    container.innerHTML = await response.text();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

/* =========================
   Primary Sidebar
   ========================= */

function initializeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle");

  if (!sidebar || !sidebarToggle) return;

  // Default Sidebar State (set per page with data-sidebar="collapsed")
  if (document.body.dataset.sidebar === "collapsed") {
    setCollapsed(sidebar, sidebarToggle, true);
  }

  // Page-Specific Active Navigation (matches data-page on <body>)
  const currentPage = document.body.dataset.page;

  sidebar.querySelectorAll("[data-nav]").forEach((item) => {
    const isActive = item.dataset.nav === currentPage;

    item.classList.toggle("active", isActive);

    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  // Collapse and Expand
  sidebarToggle.addEventListener("click", () => {
    const isCollapsed = !sidebar.classList.contains("collapsed");
    setCollapsed(sidebar, sidebarToggle, isCollapsed);
  });
}

function setCollapsed(sidebar, sidebarToggle, isCollapsed) {
  sidebar.classList.toggle("collapsed", isCollapsed);
  sidebarToggle.setAttribute("aria-expanded", String(!isCollapsed));
  sidebarToggle.setAttribute(
    "aria-label",
    isCollapsed ? "Expand sidebar" : "Collapse sidebar",
  );
}

/* =========================
   Secondary Sidebar
   ========================= */

function initializeSecondarySidebar(container) {
  const currentPage = document.body.dataset.secondaryPage;

  container.querySelectorAll("[data-nav]").forEach((item) => {
    const isActive = item.dataset.nav === currentPage;

    item.classList.toggle("active", isActive);

    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });
}

/* =========================
   Initialize
   ========================= */

const sidebarContainer = document.getElementById("sidebar-container");

loadComponent("components/sidebar.html", sidebarContainer).then((loaded) => {
  if (loaded) initializeSidebar();
});

const secondaryNavType = document.body.dataset.secondaryNav;
const secondaryContainer = document.getElementById(
  "secondary-sidebar-container",
);

if (secondaryNavType) {
  loadComponent(
    `components/${secondaryNavType}-sidebar.html`,
    secondaryContainer,
  ).then((loaded) => {
    if (loaded) initializeSecondarySidebar(secondaryContainer);
  });
}
