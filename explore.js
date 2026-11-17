"use strict";

/* ================= CATEGORY DATA ================= */

const categories = [
    {
        id: "street",
        name: "Street",
        tags: "street,city",
        cover: "photo-1519608487953-e999c86e7455",
        titles: [
            "City Rhythms",
            "Around the Corner",
            "Everyday Encounters",
            "The Streets Below",
            "Passing Moments"
        ]
    },
    {
        id: "portraits",
        name: "Portraits",
        tags: "portrait,person",
        cover: "photo-1534528741775-53994a69daeb",
        titles: [
            "Human Connection",
            "Quiet Confidence",
            "A Familiar Face",
            "In the Moment",
            "Expressions"
        ]
    },
    {
        id: "architecture",
        name: "Architecture",
        tags: "architecture,building",
        cover: "photo-1487958449943-2429e8be8625",
        titles: [
            "Lines and Light",
            "Urban Geometry",
            "Built Perspectives",
            "Looking Upward",
            "Spaces Between"
        ]
    },
    {
        id: "fashion",
        name: "Fashion",
        tags: "fashion,style",
        cover: "photo-1529139574466-a303027c1d8b",
        titles: [
            "Personal Style",
            "A Bold Statement",
            "In Motion",
            "Details of Style",
            "Modern Silhouettes"
        ]
    },
    {
        id: "nature",
        name: "Nature",
        tags: "nature,landscape",
        cover: "photo-1470770841072-f978cf4d019e",
        titles: [
            "Beyond the Horizon",
            "Into the Green",
            "Natural Wonders",
            "Quiet Landscapes",
            "Wild Light"
        ]
    },
    {
        id: "documentary",
        name: "Documentary",
        tags: "people,daily,life",
        cover: "photo-1500530855697-b586d89ba3ee",
        titles: [
            "Stories Around Us",
            "Daily Life",
            "Shared Spaces",
            "Life Unfolding",
            "Ordinary Moments"
        ]
    }
];


/* ================= GENERATE 600 ENTRIES ================= */

// Each category contains 100 demo entries.
//
// The lock value makes each photo request distinct, but the external
// provider can still return the same photograph for different requests.
//
// Replace the image URLs and titles with your own curated photographs
// when real project content is available.

const allPhotos = categories.flatMap((category, categoryIndex) => {

    return Array.from({ length: 100 }, (_, photoIndex) => {

        const id = categoryIndex * 100 + photoIndex + 1;

        const number = String(photoIndex + 1).padStart(3, "0");

        const baseTitle =
            category.titles[photoIndex % category.titles.length];

        return {
            id,
            category: category.id,
            categoryName: category.name,
            title: `${baseTitle} ${number}`,
            image:
                `https://loremflickr.com/640/800/` +
                `${category.tags}?lock=${id}`
        };

    });

});


/* ================= ELEMENTS ================= */

const categoryGrid = document.getElementById("categoryGrid");

const categoryFilters = document.getElementById("categoryFilters");

const gallery = document.getElementById("photoGallery");

const galleryTitle = document.getElementById("galleryTitle");

const resultCount = document.getElementById("resultCount");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const resetGallery = document.getElementById("resetGallery");

const pagination = document.getElementById("pagination");

const pageNumbers = document.getElementById("pageNumbers");

const prevPage = document.getElementById("prevPage");

const nextPage = document.getElementById("nextPage");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxPosition = document.getElementById("lightboxPosition");

const photoSource = document.getElementById("photoSource");

const closeLightbox = document.getElementById("closeLightbox");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");


/* ================= GALLERY STATE ================= */

const photosPerPage = 30;

let activeCategory = "all";

let currentPage = 1;

let filteredPhotos = [];

let currentLightboxIndex = 0;

let previousFocus = null;


/* ================= VALIDATE CATEGORY ================= */

function isValidCategory(categoryId) {

    return (
        categoryId === "all" ||
        categories.some(category => category.id === categoryId)
    );

}


/* ================= CATEGORY CARDS ================= */

function createCategoryCards() {

    categories.forEach(category => {

        const card = document.createElement("a");

        card.className = "category-card";

        card.href = `#${category.id}`;

        const image = document.createElement("img");

        image.src =
            `https://images.unsplash.com/${category.cover}` +
            "?auto=format&fit=crop&w=500&q=80";

        image.alt = "";

        image.loading = "lazy";

        const title = document.createElement("strong");

        title.textContent = `${category.name} ↗`;

        const count = document.createElement("small");

        count.textContent = "100 PHOTOGRAPHS";

        card.append(image, title, count);

        card.addEventListener("click", event => {

            event.preventDefault();

            selectCategory(category.id);

        });

        categoryGrid.appendChild(card);

    });

}


/* ================= CATEGORY FILTER BUTTONS ================= */

function createCategoryFilters() {

    const filterOptions = [
        {
            id: "all",
            name: "All Photos"
        },
        ...categories
    ];

    filterOptions.forEach(category => {

        const button = document.createElement("button");

        button.type = "button";

        button.dataset.category = category.id;

        button.textContent = category.name;

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {

            selectCategory(category.id);

        });

        categoryFilters.appendChild(button);

    });

}


/* ================= SELECT CATEGORY ================= */

function selectCategory(categoryId, shouldScroll = true) {

    if (!isValidCategory(categoryId)) {
        return;
    }

    activeCategory = categoryId;

    // Keep the category in the URL for manual dropdown links.
    // Assigning a hash also works when opening this page as a local file.

    if (window.location.hash !== `#${categoryId}`) {
        window.location.hash = categoryId;
    }

    applyFilters();

    if (shouldScroll) {
        scrollToGallery();
    }

}


/* ================= SEARCH AND FILTER ================= */

function applyFilters() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    filteredPhotos = allPhotos.filter(photo => {

        const matchesCategory =
            activeCategory === "all" ||
            photo.category === activeCategory;

        const searchableText =
            `${photo.title} ${photo.categoryName}`.toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;

    });

    currentPage = 1;

    displayPhotos();

}


/* ================= UPDATE GALLERY HEADING ================= */

function updateGalleryHeading() {

    if (activeCategory === "all") {

        galleryTitle.textContent = "All Photography";

    } else {

        const category = categories.find(category => {

            return category.id === activeCategory;

        });

        galleryTitle.textContent = `${category.name} Photography`;

    }

    categoryFilters.querySelectorAll("button").forEach(button => {

        const isActive =
            button.dataset.category === activeCategory;

        button.setAttribute("aria-pressed", String(isActive));

    });

}


/* ================= CREATE PHOTO CARD ================= */

function createPhotoCard(photo) {

    const card = document.createElement("article");

    card.className = "photo-card";

    const button = document.createElement("button");

    button.type = "button";

    button.setAttribute(
        "aria-label",
        `Open ${photo.title}, ${photo.categoryName}`
    );

    const image = document.createElement("img");

    image.src = photo.image;

    image.alt = photo.title;

    image.loading = "lazy";

    image.decoding = "async";

    image.width = 640;

    image.height = 800;

    image.addEventListener("error", () => {

        image.hidden = true;

        const fallback = document.createElement("span");

        fallback.className = "image-failed";

        fallback.textContent =
            "Photo unavailable. Open the preview to retry.";

        button.prepend(fallback);

    }, { once: true });

    const overlay = document.createElement("span");

    overlay.className = "photo-overlay";

    const title = document.createElement("strong");

    title.textContent = photo.title;

    const category = document.createElement("small");

    category.textContent = `${photo.categoryName} · View photo ↗`;

    overlay.append(title, category);

    button.append(image, overlay);

    button.addEventListener("click", () => {

        openPhoto(photo.id);

    });

    card.appendChild(button);

    return card;

}


/* ================= DISPLAY PHOTOS ================= */

function displayPhotos() {

    updateGalleryHeading();

    gallery.replaceChildren();

    const start = (currentPage - 1) * photosPerPage;

    const currentPhotos = filteredPhotos.slice(
        start,
        start + photosPerPage
    );

    const hasResults = filteredPhotos.length > 0;

    emptyMessage.hidden = hasResults;

    pagination.hidden = !hasResults;

    if (!hasResults) {

        resultCount.textContent = "0 photographs";

        pageNumbers.replaceChildren();

        return;

    }

    resultCount.textContent =
        `${start + 1}–${start + currentPhotos.length}` +
        ` of ${filteredPhotos.length} photographs`;

    const fragment = document.createDocumentFragment();

    currentPhotos.forEach(photo => {

        fragment.appendChild(createPhotoCard(photo));

    });

    gallery.appendChild(fragment);

    updatePagination();

}


/* ================= PAGINATION ================= */

function updatePagination() {

    const totalPages = Math.ceil(
        filteredPhotos.length / photosPerPage
    );

    pageNumbers.replaceChildren();

    let visiblePages;

    if (totalPages <= 7) {

        visiblePages = Array.from(
            { length: totalPages },
            (_, index) => index + 1
        );

    } else {

        // Keep the pagination compact on mobile.

        visiblePages = [
            ...new Set([
                1,
                currentPage - 1,
                currentPage,
                currentPage + 1,
                totalPages
            ])
        ]
            .filter(page => page >= 1 && page <= totalPages)
            .sort((a, b) => a - b);

    }

    visiblePages.forEach((page, index) => {

        const previousPage = visiblePages[index - 1];

        if (index > 0 && page - previousPage > 1) {

            const dots = document.createElement("span");

            dots.className = "page-dots";

            dots.textContent = "…";

            dots.setAttribute("aria-hidden", "true");

            pageNumbers.appendChild(dots);

        }

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = page;

        button.setAttribute("aria-label", `Page ${page}`);

        if (page === currentPage) {

            button.setAttribute("aria-current", "page");

        }

        button.addEventListener("click", () => {

            changePage(page);

        });

        pageNumbers.appendChild(button);

    });

    prevPage.disabled = currentPage === 1;

    nextPage.disabled = currentPage >= totalPages;

}


/* ================= CHANGE PAGE ================= */

function changePage(page) {

    const totalPages = Math.ceil(
        filteredPhotos.length / photosPerPage
    );

    if (page < 1 || page > totalPages) {
        return;
    }

    currentPage = page;

    displayPhotos();

    scrollToGallery();

    const activePageButton = pageNumbers.querySelector(
        '[aria-current="page"]'
    );

    activePageButton?.focus({ preventScroll: true });

}


/* ================= SCROLL TO GALLERY ================= */

function scrollToGallery() {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("gallery").scrollIntoView({
        behavior: prefersReducedMotion ? "instant" : "smooth",
        block: "start"
    });

}


/* ================= GALLERY EVENTS ================= */

prevPage.addEventListener("click", () => {

    changePage(currentPage - 1);

});

nextPage.addEventListener("click", () => {

    changePage(currentPage + 1);

});

searchInput.addEventListener("input", applyFilters);

resetGallery.addEventListener("click", () => {

    searchInput.value = "";

    selectCategory("all", false);

    searchInput.focus();

});


/* ================= OPEN LIGHTBOX ================= */

function openPhoto(photoId) {

    currentLightboxIndex = filteredPhotos.findIndex(photo => {

        return photo.id === photoId;

    });

    if (currentLightboxIndex === -1) {
        return;
    }

    previousFocus = document.activeElement;

    updateLightbox();

    lightbox.showModal();

    document.body.style.overflow = "hidden";

    closeLightbox.focus();

}


/* ================= UPDATE LIGHTBOX ================= */

function updateLightbox() {

    const photo = filteredPhotos[currentLightboxIndex];

    if (!photo) {
        return;
    }

    lightboxImage.src = photo.image;

    lightboxImage.alt = photo.title;

    lightboxTitle.textContent =
        `${photo.title} · ${photo.categoryName}`;

    lightboxPosition.textContent =
        `${currentLightboxIndex + 1} / ${filteredPhotos.length}`;

    photoSource.href = photo.image;

}


/* ================= LIGHTBOX NAVIGATION ================= */

function moveLightbox(direction) {

    if (filteredPhotos.length === 0) {
        return;
    }

    currentLightboxIndex =
        (
            currentLightboxIndex +
            direction +
            filteredPhotos.length
        ) % filteredPhotos.length;

    updateLightbox();

}

lightboxPrev.addEventListener("click", () => {

    moveLightbox(-1);

});

lightboxNext.addEventListener("click", () => {

    moveLightbox(1);

});

closeLightbox.addEventListener("click", () => {

    lightbox.close();

});


/* ================= LIGHTBOX KEYBOARD ================= */

// Native <dialog> handles Escape and keeps keyboard focus inside it.

lightbox.addEventListener("keydown", event => {

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        moveLightbox(-1);

    }

    if (event.key === "ArrowRight") {

        event.preventDefault();

        moveLightbox(1);

    }

});


/* ================= LIGHTBOX CLOSE ================= */

lightbox.addEventListener("close", () => {

    document.body.style.overflow = "";

    previousFocus?.focus();

});


// Close when clicking outside the dialog rectangle.

lightbox.addEventListener("click", event => {

    if (event.target !== lightbox) {
        return;
    }

    const bounds = lightbox.getBoundingClientRect();

    const clickedOutside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (clickedOutside) {

        lightbox.close();

    }

});


/* ================= CATEGORY URL LINKS ================= */

window.addEventListener("hashchange", () => {

    const categoryId = window.location.hash.slice(1);

    if (
        isValidCategory(categoryId) &&
        categoryId !== activeCategory
    ) {

        activeCategory = categoryId;

        applyFilters();

        scrollToGallery();

    }

});


/* ================= INITIALIZE ================= */

createCategoryCards();

createCategoryFilters();

const initialCategory = window.location.hash.slice(1);

if (isValidCategory(initialCategory)) {

    activeCategory = initialCategory;

}

applyFilters();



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

            <a href="culture.html">
                Culture — Through Nigerian Lenses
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

            <a href="library.html">
                My Library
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