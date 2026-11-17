/* =====================================
   SNAPX TRENDING PAGE
===================================== */


// =====================================
// ELEMENTS
// =====================================

const gallery = document.getElementById("photoGallery");

const categoryFilter = document.getElementById("categoryFilter");

const searchToggle = document.getElementById("searchToggle");

const searchContainer = document.getElementById("searchContainer");

const searchInput = document.getElementById("searchInput");

const clearSearch = document.getElementById("clearSearch");

const photoCount = document.getElementById("photoCount");

const pagination = document.getElementById("pagination");

const pageNumbers = document.getElementById("pageNumbers");

const prevPage = document.getElementById("prevPage");

const nextPage = document.getElementById("nextPage");

const emptyMessage = document.getElementById("emptyMessage");

const resetGallery = document.getElementById("resetGallery");

const backToTop = document.getElementById("backToTop");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxPhotographer = document.getElementById("lightboxPhotographer");

const closeLightbox = document.getElementById("closeLightbox");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");


// =====================================
// PHOTO DATA
// =====================================

const categories = [
    "nature",
    "portrait",
    "architecture",
    "street",
    "travel",
    "fashion",
    "wildlife",
    "abstract"
];

const photographers = [
    "lensbydavid",
    "nina_visuals",
    "k_motion",
    "naturelens",
    "visualsbytemi",
    "framebyjames",
    "thevisualdiary",
    "capturesbyella",
    "shotbyalex",
    "lightandlens"
];

const photoTitles = [
    "The Quiet Mountains",
    "Golden Hour",
    "Urban Stories",
    "Minimal Architecture",
    "A Different Perspective",
    "Into the Wild",
    "The Art of Light",
    "Between Two Worlds",
    "Silent Moments",
    "A Walk Through Time",
    "Natural Beauty",
    "Beyond the Horizon",
    "City After Dark",
    "Hidden Corners",
    "The Human Element"
];


// Generate 150 unique photo entries.

const allPhotos = Array.from({ length: 150 }, (_, index) => {

    const category = categories[index % categories.length];

    const photographer =
        photographers[index % photographers.length];

    const title =
        photoTitles[index % photoTitles.length];

    return {

        id: index + 1,

        title: `${title} ${index + 1}`,

        photographer: photographer,

        category: category,

        // Unique image for each photograph.
        image: `https://picsum.photos/seed/snapx-${index + 1}/700/900`

    };

});


// =====================================
// GALLERY SETTINGS
// =====================================

const photosPerPage = 30;

let currentPage = 1;

let filteredPhotos = [...allPhotos];

let currentLightboxIndex = 0;


// =====================================
// CREATE PHOTO CARD
// =====================================

function createPhotoCard(photo, index) {

    const card = document.createElement("article");

    card.className = "photo-card";

    card.style.animationDelay = `${(index % 12) * 0.03}s`;

    card.innerHTML = `

        <img
            src="${photo.image}"
            alt="${photo.title}"
            loading="lazy"
        >

        <div class="photo-overlay">

            <div class="photo-info">

                ${photo.photographer}

                <small>${photo.category}</small>

            </div>

            <button
                class="photo-open"
                aria-label="Open photograph"
                type="button"
            >

                <i class="fa-solid fa-expand"></i>

            </button>

        </div>

    `;

    card.addEventListener("click", () => {

        openLightbox(photo.id);

    });

    return card;

}


// =====================================
// DISPLAY PHOTOGRAPHS
// =====================================

function displayPhotos() {

    gallery.innerHTML = "";

    const start = (currentPage - 1) * photosPerPage;

    const end = start + photosPerPage;

    const currentPhotos = filteredPhotos.slice(start, end);

    if (filteredPhotos.length === 0) {

        gallery.style.display = "none";

        emptyMessage.classList.add("show");

        pagination.style.display = "none";

        return;

    }

    gallery.style.display = "block";

    emptyMessage.classList.remove("show");

    pagination.style.display = "flex";


    currentPhotos.forEach((photo, index) => {

        const card = createPhotoCard(photo, index);

        gallery.appendChild(card);

    });


    updatePagination();

}


// =====================================
// PAGINATION
// =====================================

function updatePagination() {

    const totalPages = Math.ceil(
        filteredPhotos.length / photosPerPage
    );

    pageNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.className = "page-number";

        button.textContent = i;

        if (i === currentPage) {

            button.classList.add("active");

            button.setAttribute("aria-current", "page");

        }

        button.addEventListener("click", () => {

            changePage(i);

        });

        pageNumbers.appendChild(button);

    }

    prevPage.disabled = currentPage === 1;

    nextPage.disabled = currentPage === totalPages;

}


// =====================================
// CHANGE PAGE
// =====================================

function changePage(page) {

    const totalPages = Math.ceil(
        filteredPhotos.length / photosPerPage
    );

    if (page < 1 || page > totalPages) return;

    currentPage = page;

    displayPhotos();

    scrollToGallery();

}


// =====================================
// SMOOTH SCROLL
// =====================================

function scrollToGallery() {

    const headerOffset = 85;

    const position =
        gallery.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;

    window.scrollTo({

        top: position,

        behavior: "smooth"

    });

}


// =====================================
// PREVIOUS AND NEXT PAGE
// =====================================

prevPage.addEventListener("click", () => {

    if (currentPage > 1) {

        changePage(currentPage - 1);

    }

});


nextPage.addEventListener("click", () => {

    const totalPages = Math.ceil(
        filteredPhotos.length / photosPerPage
    );

    if (currentPage < totalPages) {

        changePage(currentPage + 1);

    }

});


// =====================================
// CATEGORY FILTER
// =====================================

categoryFilter.addEventListener("change", () => {

    applyFilters();

});


// =====================================
// SEARCH PHOTOGRAPHS
// =====================================

function applyFilters() {

    const selectedCategory = categoryFilter.value;

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();


    filteredPhotos = allPhotos.filter(photo => {

        const matchesCategory =
            selectedCategory === "all" ||
            photo.category === selectedCategory;


        const matchesSearch =

            photo.title.toLowerCase().includes(searchTerm) ||

            photo.photographer.toLowerCase().includes(searchTerm) ||

            photo.category.toLowerCase().includes(searchTerm);


        return matchesCategory && matchesSearch;

    });


    currentPage = 1;

    photoCount.textContent = filteredPhotos.length;

    displayPhotos();

}


// Search as the user types.

searchInput.addEventListener("input", () => {

    applyFilters();

});


// =====================================
// SEARCH BUTTON
// =====================================

searchToggle.addEventListener("click", () => {

    searchContainer.classList.toggle("active");

    if (searchContainer.classList.contains("active")) {

        searchInput.focus();

        searchToggle.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        searchToggle.innerHTML =
            '<i class="fa-solid fa-magnifying-glass"></i>';

    }

});


// =====================================
// CLEAR SEARCH
// =====================================

clearSearch.addEventListener("click", () => {

    searchInput.value = "";

    applyFilters();

    searchInput.focus();

});


// =====================================
// RESET GALLERY
// =====================================

resetGallery.addEventListener("click", () => {

    categoryFilter.value = "all";

    searchInput.value = "";

    applyFilters();

});


// =====================================
// LIGHTBOX
// =====================================

function openLightbox(photoId) {

    currentLightboxIndex = filteredPhotos.findIndex(
        photo => photo.id === photoId
    );

    if (currentLightboxIndex === -1) return;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


function updateLightbox() {

    const photo = filteredPhotos[currentLightboxIndex];

    lightboxImage.src = photo.image;

    lightboxImage.alt = photo.title;

    lightboxTitle.textContent = photo.title;

    lightboxPhotographer.textContent =
        `Photographed by @${photo.photographer}`;

}


function closeLightboxWindow() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


closeLightbox.addEventListener("click", closeLightboxWindow);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightboxWindow();

    }

});


// =====================================
// LIGHTBOX NEXT / PREVIOUS
// =====================================

function nextLightboxPhoto() {

    currentLightboxIndex++;

    if (currentLightboxIndex >= filteredPhotos.length) {

        currentLightboxIndex = 0;

    }

    updateLightbox();

}


function previousLightboxPhoto() {

    currentLightboxIndex--;

    if (currentLightboxIndex < 0) {

        currentLightboxIndex = filteredPhotos.length - 1;

    }

    updateLightbox();

}


lightboxNext.addEventListener("click", nextLightboxPhoto);

lightboxPrev.addEventListener("click", previousLightboxPhoto);


// =====================================
// KEYBOARD NAVIGATION
// =====================================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {

        closeLightboxWindow();

    }

    if (event.key === "ArrowRight") {

        nextLightboxPhoto();

    }

    if (event.key === "ArrowLeft") {

        previousLightboxPhoto();

    }

});


// =====================================
// BACK TO TOP
// =====================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// INITIALIZE GALLERY
// =====================================

displayPhotos();


(() => {
    "use strict";

    /*
     * Load this AFTER the page's existing script.
     * Do not include it on index.html.
     */

    const file = location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (
        file === "index.html" ||
        document.querySelector(".snapx-header")
    ) {
        return;
    }

    const oldHeader = document.querySelector("body > header");

    if (!oldHeader) return;

    const page = file.includes("challenge")
        ? "challenge"
        : file.includes("community")
            ? "community"
            : file.includes("trending")
                ? "trending"
                : "explore";

    const storageKey = "snapx-shared-profile";

    function icon(paths) {
        return `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                aria-hidden="true"
            >
                ${paths}
            </svg>
        `;
    }


    /* ================= CREATE HEADER ================= */

    const header = document.createElement("header");

    header.className = "snapx-header";

    header.innerHTML = `
        <div class="snapx-header-left">

            <button
                class="snapx-icon-button"
                id="snapxMenu"
                type="button"
                aria-label="Open navigation"
                aria-expanded="false"
                aria-controls="snapxDrawer"
            >
                ${icon('<path d="M4 6h16M4 12h16M4 18h16"/>')}
            </button>

            <a class="snapx-logo" href="index.html">
                snap<span>X</span>
            </a>

        </div>

        <div class="snapx-header-right">

            <button
                class="snapx-icon-button"
                id="searchToggle"
                type="button"
                aria-label="Open search"
                aria-expanded="false"
                aria-controls="snapxSearchPanel"
            >
                ${
                    icon(
                        '<circle cx="10.5" cy="10.5" r="6.5"/>' +
                        '<path d="m16 16 4.5 4.5"/>'
                    )
                }
            </button>

            <button
                class="snapx-avatar"
                id="profileButton"
                type="button"
                aria-label="Open demo profile"
            >
                ?
            </button>

        </div>

        <div
            class="snapx-search-panel"
            id="snapxSearchPanel"
            hidden
        >

            <form class="snapx-search-form" role="search">

                <input
                    id="snapxSearch"
                    type="search"
                    autocomplete="off"
                    aria-label="Search this page"
                >

                <button
                    class="snapx-search-submit"
                    type="submit"
                >
                    Search
                </button>

                <button
                    class="snapx-icon-button"
                    id="snapxSearchClose"
                    type="button"
                    aria-label="Close search"
                >
                    ✕
                </button>

            </form>

            <p
                class="snapx-search-status"
                id="snapxSearchStatus"
                role="status"
                aria-live="polite"
            ></p>

        </div>
    `;

    oldHeader.replaceWith(header);


    /* ================= CREATE LEFT DRAWER ================= */

    const drawer = document.createElement("dialog");

    drawer.className = "snapx-drawer";
    drawer.id = "snapxDrawer";

    drawer.setAttribute("aria-label", "Snapx navigation");

    drawer.innerHTML = `
        <div class="snapx-drawer-top">

            <a class="snapx-drawer-brand" href="index.html">
                snap<span>X</span>
            </a>

            <button
                class="snapx-close"
                type="button"
                aria-label="Close navigation"
            >
                ✕
            </button>

        </div>

        <nav
            class="snapx-drawer-nav"
            aria-label="Main navigation"
        >
            <a href="index.html">Home</a>

            <a href="index.html#discover">
                Discover photography
            </a>

            <a href="explore.html">
                Explore categories
            </a>

            <a href="trending-in-snapx.html">
                Trending on snapX
            </a>

            <a href="community.html">
                Community
            </a>

            <a href="challenge.html">
                Challenges
            </a>
        </nav>

        <p class="snapx-drawer-label">
            EXPLORE SNAPX
        </p>

        <nav
            class="snapx-drawer-nav"
            aria-label="Community shortcuts"
        >
            <a href="community.html#photographers">
                Find photographers
            </a>

            <a href="community.html#featured-members">
                Featured members
            </a>

            <a href="community.html#collections">
                Curated collections
            </a>

            <a href="challenge.html#how-it-works">
                How campaigns work
            </a>

            <a href="challenge.html#faq">
                Challenge FAQ
            </a>
        </nav>

        <p class="snapx-drawer-note">
            Different lenses.<br>
            Shared passion.
        </p>
    `;

    document.body.append(drawer);


    /* ================= CREATE PROFILE DIALOG ================= */

    const profileDialog = document.createElement("dialog");

    profileDialog.className = "snapx-profile-dialog";

    profileDialog.setAttribute(
        "aria-labelledby",
        "snapxProfileTitle"
    );

    profileDialog.innerHTML = `
        <div class="snapx-profile-heading">

            <h2
                class="snapx-profile-title"
                id="snapxProfileTitle"
            >
                Your demo profile
            </h2>

            <button
                class="snapx-close"
                type="button"
                aria-label="Close profile"
            >
                ✕
            </button>

        </div>

        <p class="snapx-profile-copy">
            Choose a display name. Your initial appears in the
            header across these pages. This is a local preview,
            not an online account.
        </p>

        <form class="snapx-profile-form">

            <label>
                Display name

                <input
                    name="displayName"
                    maxlength="60"
                    autocomplete="nickname"
                    required
                >
            </label>

            <button
                class="snapx-profile-save"
                type="submit"
            >
                Save name
            </button>

        </form>

        <p
            class="snapx-profile-status"
            role="status"
            aria-live="polite"
        ></p>
    `;

    document.body.append(profileDialog);


    /* ================= ELEMENTS ================= */

    const menu = document.getElementById("snapxMenu");

    const searchToggle = document.getElementById("searchToggle");

    const searchPanel = document.getElementById("snapxSearchPanel");

    const search = document.getElementById("snapxSearch");

    const searchStatus = document.getElementById("snapxSearchStatus");

    const avatar = document.getElementById("profileButton");

    let drawerTimer;
    let savedOverflow = "";
    let profileName = "";


    /* ================= PROFILE STORAGE ================= */

    function read(key) {
        try {
            return JSON.parse(
                localStorage.getItem(key) || "null"
            );
        } catch {
            return null;
        }
    }

    function store(key, value) {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;
        } catch {
            return false;
        }
    }

    function setAvatar(name) {
        profileName = typeof name === "string"
            ? name.trim()
            : "";

        avatar.textContent = profileName
            ? Array.from(profileName)[0].toLocaleUpperCase()
            : "?";

        avatar.title = profileName
            ? `${profileName} · Edit demo profile`
            : "Create your demo profile";

        avatar.setAttribute(
            "aria-label",
            avatar.title
        );
    }

    function updateName(name) {
        const saved = store(storageKey, { name });

        const discovery = read("snapx-discovery-v1") || {};

        discovery.profile = { name };

        store("snapx-discovery-v1", discovery);

        if (
            page === "challenge" &&
            typeof state !== "undefined"
        ) {
            state.profile = { name };

            if (typeof persist === "function") {
                persist();
            }
        }

        setAvatar(name);

        return saved;
    }

    /*
     * Keep the icon synchronized when Challenge's existing
     * submission/profile code changes the display name.
     */

    if (
        page === "challenge" &&
        typeof window.updateProfile === "function"
    ) {
        const originalUpdate = window.updateProfile;

        window.updateProfile = function (...args) {
            const result = originalUpdate.apply(this, args);

            const name = typeof state !== "undefined"
                ? state.profile?.name || ""
                : "";

            store(storageKey, { name });

            setAvatar(name);

            return result;
        };
    }

    const storedName =
        read(storageKey)?.name ||
        read("snapx-campaign-demo-v1")?.profile?.name ||
        read("snapx-discovery-v1")?.profile?.name ||
        "";

    setAvatar(storedName);

    if (
        storedName &&
        page === "challenge" &&
        typeof state !== "undefined"
    ) {
        state.profile = { name: storedName };
    }

    window.addEventListener("storage", event => {
        if (event.key !== storageKey) return;

        const name = read(storageKey)?.name || "";

        setAvatar(name);

        if (
            page === "challenge" &&
            typeof state !== "undefined"
        ) {
            state.profile = name ? { name } : null;
        }
    });


    /* ================= BODY SCROLL LOCK ================= */

    function lockBody() {
        savedOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";
    }

    function unlockBody() {
        document.body.style.overflow = savedOverflow;
    }


    /* ================= LEFT DRAWER ================= */

    drawer.querySelectorAll("a").forEach(link => {
        if (link.getAttribute("href") === file) {
            link.setAttribute("aria-current", "page");
        }

        link.addEventListener("click", () => {
            closeDrawer(true);
        });
    });

    function closeDrawer(immediate = false) {
        if (!drawer.open) return;

        clearTimeout(drawerTimer);

        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation");

        const reducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (immediate || reducedMotion) {
            drawer.close();
        } else {
            drawer.classList.add("snapx-closing");

            drawerTimer = setTimeout(() => {
                drawer.close();
            }, 250);
        }
    }

    menu.addEventListener("click", () => {
        setSearch(false);

        clearTimeout(drawerTimer);

        drawer.classList.remove("snapx-closing");

        lockBody();

        drawer.showModal();

        menu.setAttribute("aria-expanded", "true");
        menu.setAttribute("aria-label", "Close navigation");

        drawer.querySelector(".snapx-close").focus();
    });

    drawer.querySelector(".snapx-close").addEventListener(
        "click",
        () => closeDrawer()
    );

    drawer.addEventListener("cancel", event => {
        event.preventDefault();

        closeDrawer();
    });

    drawer.addEventListener("close", () => {
        clearTimeout(drawerTimer);

        drawer.classList.remove("snapx-closing");

        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation");

        unlockBody();

        menu.focus();
    });

    drawer.addEventListener("click", event => {
        const bounds = drawer.getBoundingClientRect();

        const outside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;

        if (event.target === drawer && outside) {
            closeDrawer();
        }
    });


    /* ================= PROFILE INTERACTIONS ================= */

    avatar.addEventListener("click", event => {
        event.stopImmediatePropagation();

        setSearch(false);

        lockBody();

        profileDialog.querySelector("input").value = profileName;

        profileDialog.querySelector(
            ".snapx-profile-status"
        ).textContent = "";

        profileDialog.showModal();

        profileDialog.querySelector("input").focus();
    }, true);

    profileDialog.querySelector(".snapx-close").addEventListener(
        "click",
        () => profileDialog.close()
    );

    profileDialog.addEventListener("close", () => {
        unlockBody();

        avatar.focus();
    });

    profileDialog.querySelector("form").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            const name = profileDialog
                .querySelector("input")
                .value
                .trim();

            if (!name) {
                profileDialog.querySelector(
                    ".snapx-profile-status"
                ).textContent = "Enter your display name.";

                return;
            }

            const saved = updateName(name);

            profileDialog.querySelector(
                ".snapx-profile-status"
            ).textContent = saved
                ? "Name saved on this device."
                : "Name saved for this visit only; browser storage is unavailable.";

            profileDialog.close();
        }
    );


    /* ================= SEARCH PANEL ================= */

    function setSearch(open, focus = true) {
        searchPanel.hidden = !open;

        searchToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        searchToggle.setAttribute(
            "aria-label",
            open ? "Close search" : "Open search"
        );

        if (open && focus) {
            search.focus();
        }
    }

    searchToggle.addEventListener("click", event => {
        event.stopImmediatePropagation();

        setSearch(searchPanel.hidden);
    }, true);

    document.getElementById(
        "snapxSearchClose"
    ).addEventListener("click", () => {
        setSearch(false);

        searchToggle.focus();
    });

    document.addEventListener("click", event => {
        if (!header.contains(event.target)) {
            setSearch(false);
        }
    });

    header.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            !searchPanel.hidden
        ) {
            setSearch(false);

            searchToggle.focus();
        }
    });


    /* ================= PAGE SEARCH CONNECTIONS ================= */

    const target =
        page === "challenge"
            ? document.getElementById("campaigns")
            : page === "community"
                ? document.getElementById("photographers")
                : page === "explore"
                    ? document.getElementById("gallery")
                    : document.getElementById("photoGallery");

    const nativeInput =
        page === "community"
            ? document.getElementById("photographerSearch")
            : page === "challenge"
                ? null
                : document.getElementById("searchInput");

    search.placeholder =
        page === "challenge"
            ? "Search campaigns, themes or formats..."
            : page === "community"
                ? "Search photographers or locations..."
                : "Search photographs or categories...";

    if (nativeInput) {
        search.value = nativeInput.value;
    }

    function announce() {
        const statusId =
            page === "challenge"
                ? "campaignStatus"
                : page === "trending"
                    ? "photoCount"
                    : "resultCount";

        const result = document.getElementById(
            statusId
        )?.textContent || "";

        searchStatus.textContent =
            result +
            (
                page === "trending"
                    ? " matching photographs"
                    : ""
            ) +
            " · Existing category filters still apply.";
    }

    function filterCampaigns() {
        const query = search.value.trim().toLowerCase();

        const cards = [
            ...document.querySelectorAll(
                "#campaignGrid .campaign-card"
            )
        ];

        cards.forEach(card => {
            card.hidden = !card.textContent
                .toLowerCase()
                .includes(query);
        });

        const count = cards.filter(card => !card.hidden).length;

        const status = document.getElementById(
            "campaignStatus"
        );

        if (status) {
            status.textContent =
                `${count} matching ` +
                `${count === 1 ? "campaign" : "campaigns"}` +
                " · current status and type filters";
        }

        const empty = document.getElementById(
            "campaignEmpty"
        );

        if (empty) {
            empty.hidden = count > 0;
        }

        announce();
    }

    /*
     * Keep campaign search applied when the user changes
     * the existing status or campaign-type controls.
     */

    if (
        page === "challenge" &&
        typeof window.renderCampaigns === "function"
    ) {
        const originalRender = window.renderCampaigns;

        window.renderCampaigns = function (...args) {
            const result = originalRender.apply(this, args);

            filterCampaigns();

            return result;
        };

        document.getElementById(
            "resetFilters"
        )?.addEventListener("click", () => {
            search.value = "";
        }, true);
    }

    function applySearch() {
        if (page === "challenge") {
            filterCampaigns();
            return;
        }

        if (nativeInput) {
            nativeInput.value = search.value;

            nativeInput.dispatchEvent(
                new Event("input", { bubbles: true })
            );
        }

        announce();
    }

    search.addEventListener("input", applySearch);

    nativeInput?.addEventListener("input", () => {
        search.value = nativeInput.value;

        announce();
    });

    [
        "clearSearch",
        "resetGallery",
        "resetSearch"
    ].forEach(id => {
        document.getElementById(id)?.addEventListener(
            "click",
            () => {
                queueMicrotask(() => {
                    search.value = nativeInput?.value || "";

                    announce();
                });
            }
        );
    });

    header.querySelector("form").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            applySearch();

            setSearch(false);

            search.blur();

            if (!target) return;

            target.setAttribute("tabindex", "-1");

            target.scrollIntoView({
                behavior: matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth",

                block: "start"
            });

            target.focus({ preventScroll: true });
        }
    );

    announce();

})();