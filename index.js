"use strict";

/* ================= HELPERS ================= */

const $ = id => document.getElementById(id);

const categories = [
    "street",
    "portraits",
    "architecture",
    "fashion",
    "nature",
    "documentary"
];

const label = value =>
    value.charAt(0).toUpperCase() + value.slice(1);

const imageUrl = (id, width = 800) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

function node(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

function button(text, className, action) {
    const element = node("button", className, text);

    element.type = "button";
    element.addEventListener("click", action);

    return element;
}

function picture(src, alt, className = "") {
    const image = node("img", className);

    image.src = src;
    image.alt = alt;
    image.loading = "lazy";
    image.decoding = "async";

    return image;
}

function toggle(list, id) {
    const index = list.indexOf(id);

    if (index < 0) list.push(id);
    else list.splice(index, 1);
}


/* ================= DEMO CREATORS ================= */

const people = [
    {
        id: "Oluwafemi",
        name: "Oluwafemi David",
        location: "Lagos, Nigeria",
        specialty: "Street",
        avatar: "photo-1506794778202-cad84cf45f1d"
    },
    {
        id: "ella",
        name: "Ella Martins",
        location: "Accra, Ghana",
        specialty: "Portraits",
        avatar: "photo-1534528741775-53994a69daeb"
    },
    {
        id: "james",
        name: "James Okafor",
        location: "Abuja, Nigeria",
        specialty: "Architecture",
        avatar: "photo-1506794778202-cad84cf45f1d"
    },
    {
        id: "nina",
        name: "Nina Cole",
        location: "London, UK",
        specialty: "Fashion",
        avatar: "photo-1517841905240-472988babdf9"
    },
    {
        id: "amara",
        name: "Amara Bello",
        location: "Nairobi, Kenya",
        specialty: "Nature",
        avatar: "photo-1534528741775-53994a69daeb"
    },
    {
        id: "david",
        name: "David Mensah",
        location: "Cape Town, South Africa",
        specialty: "Documentary",
        avatar: "photo-1506794778202-cad84cf45f1d"
    }
];


/* ================= SIXTY SAMPLE PHOTOGRAPHS ================= */

// Creator names, titles, likes, dates, and categories are demo metadata.
// They are not claims about the original stock photographers.

const imageGroups = [
    [
        "1519608487953-e999c86e7455",
        "1449824913935-59a10b8d2000",
        "1519501025264-65ba15a82390",
        "1480714378408-67cf0d13bc1b",
        "1444723121867-7a241cacace9",
        "1514565131-fce0801e5785",
        "1477959858617-67f85cf4f1df",
        "1518391846015-55a9cc003b25",
        "1514924013411-cbf25faa35bb",
        "1517732306149-e8f829eb588a"
    ],
    [
        "1534528741775-53994a69daeb",
        "1506794778202-cad84cf45f1d",
        "1517841905240-472988babdf9",
        "1500648767791-00dcc994a43e",
        "1524504388940-b1c1722653e1",
        "1522075469751-3a6694fb2f61",
        "1531123897727-8f129e1688ce",
        "1521119989659-a83eee488004",
        "1544005313-94ddf0286df2",
        "1524250502761-1ac6f2e30d43"
    ],
    [
        "1487958449943-2429e8be8625",
        "1518005020951-eccb494ad742",
        "1511818966892-d7d671e672a2",
        "1486718448742-163732cd1544",
        "1494526585095-c41746248156",
        "1486406146926-c627a92ad1ab",
        "1488972685288-c3fd157d7c7a",
        "1497366811353-6870744d04b2",
        "1497366754035-f200968a6e72",
        "1497366216548-37526070297c"
    ],
    [
        "1529139574466-a303027c1d8b",
        "1483985988355-763728e1935b",
        "1445205170230-053b83016050",
        "1532453288672-3a27e9be9efd",
        "1515886657613-9f3515b0c78f",
        "1490481651871-ab68de25d43d",
        "1485230895905-ec40ba36b9bc",
        "1496747611176-843222e1e57c",
        "1509631179647-0177331693ae",
        "1551232864-3f0890e580d9"
    ],
    [
        "1470770841072-f978cf4d019e",
        "1441974231531-c6227db76b6e",
        "1470252649378-9c29740c9fa8",
        "1500530855697-b586d89ba3ee",
        "1464822759023-fed622ff2c3b",
        "1501785888041-af3ef285b470",
        "1470071459604-3b5ec3a7fe05",
        "1469474968028-56623f02e42e",
        "1426604966848-d7adac402bff",
        "1447752875215-b2761acb3c5d"
    ],
    [
        "1516035069371-29a1b244cc32",
        "1452587925148-ce544e77e70d",
        "1455390582262-044cdead277a",
        "1529156069898-49953e39b3ac",
        "1511632765486-a01980e01a18",
        "1528605248644-14dd04022da1",
        "1517486808906-6ca8b3f04846",
        "1517457373958-b7bdd4587205",
        "1511895426328-dc8714191300",
        "1511988617509-a57c8a288659"
    ]
];

const titles = [
    "Passing moments",
    "A different angle",
    "Quiet light",
    "Between places",
    "Everyday stories",
    "A closer look",
    "In the frame",
    "Light and shadow",
    "A new perspective",
    "Worth noticing"
];

let allPhotos = imageGroups.flatMap((group, categoryIndex) => {
    return group.map((id, index) => ({
        id: `photo-${categoryIndex}-${index}`,
        image: imageUrl(`photo-${id}`),
        category: categories[categoryIndex],
        creator: people[categoryIndex].id,
        title: `${label(categories[categoryIndex])} · ${titles[index]}`,
        likes: 80 + ((categoryIndex * 173 + index * 97) % 1900),
        featured: (index * 7 + categoryIndex * 3) % 61,
        created: Date.UTC(2026, 10, 1 + categoryIndex, index),
        orientation:
            categoryIndex === 1 || categoryIndex === 3
                ? "portrait"
                : "landscape"
    }));
});


/* ================= LOCAL STATE ================= */

const storageKey = "snapx-discovery-v1";

let state = {
    likes: [],
    saves: [],
    follows: [],
    profile: null
};

try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");

    if (saved && typeof saved === "object") {
        ["likes", "saves", "follows"].forEach(key => {
            if (Array.isArray(saved[key])) {
                state[key] = saved[key].filter(
                    value => typeof value === "string"
                );
            }
        });

        if (saved.profile && typeof saved.profile.name === "string") {
            state.profile = {
                name: saved.profile.name.slice(0, 60)
            };
        }
    }
} catch {
    // Continue with in-memory state.
}
/* ================= SHARED LOCAL PROFILE ================= */

const sharedProfileKey = "snapx-shared-profile";
const campaignProfileKey = "snapx-campaign-demo-v1";

function readProfileData(key) {
    const value = JSON.parse(
        localStorage.getItem(key) || "null"
    );

    return (
        value &&
        typeof value === "object" &&
        !Array.isArray(value)
    ) ? value : null;
}

function cleanProfileName(value) {
    return typeof value === "string"
        ? value.trim().slice(0, 60)
        : "";
}

function readSharedProfile() {
    try {
        const shared = readProfileData(sharedProfileKey);

        // An empty name means the profile was deliberately removed.
        if (shared && typeof shared.name === "string") {
            const name = cleanProfileName(shared.name);

            return name ? { name } : null;
        }

        // Preserve an older name when no shared profile exists yet.
        const name =
            cleanProfileName(state.profile?.name) ||
            cleanProfileName(
                readProfileData(campaignProfileKey)?.profile?.name
            );

        if (name) {
            localStorage.setItem(
                sharedProfileKey,
                JSON.stringify({ name })
            );
        }

        return name ? { name } : null;
    } catch {
        return state.profile;
    }
}

function saveSharedProfile(value) {
    const name = cleanProfileName(value);

    state.profile = name ? { name } : null;

    // Preserve the existing likes, saved photos, and follows.
    let saved = persist();

    try {
        localStorage.setItem(
            sharedProfileKey,
            JSON.stringify({ name })
        );
    } catch {
        saved = false;
    }

    // Keep older Challenge profile data compatible.
    try {
        const campaign =
            readProfileData(campaignProfileKey) || {};

        campaign.profile = state.profile;

        localStorage.setItem(
            campaignProfileKey,
            JSON.stringify(campaign)
        );
    } catch {
        saved = false;
    }

    return saved;
}

function refreshSharedProfile() {
    const profile = readSharedProfile();

    const nextName = profile?.name || "";
    const currentName = state.profile?.name || "";

    if (nextName === currentName) return;

    state.profile = profile;

    render();
}

// Use the shared profile when the homepage first loads.
state.profile = readSharedProfile();

// Update when another tab changes or removes the shared profile.
window.addEventListener("storage", event => {
    if (
        event.key === sharedProfileKey ||
        event.key === null
    ) {
        refreshSharedProfile();
    }
});

// Recheck when returning to the homepage.
window.addEventListener("pageshow", refreshSharedProfile);
window.addEventListener("focus", refreshSharedProfile);
// Share follows with the earlier Community page.

try {
    const savedFollows = JSON.parse(
        localStorage.getItem("snapx-community-following") || "[]"
    );

    if (Array.isArray(savedFollows)) {
        state.follows = [
            ...new Set([
                ...state.follows,
                ...savedFollows.filter(id =>
                    people.some(person => person.id === id)
                )
            ])
        ];
    }
} catch {
    // Storage may be unavailable.
}

let feed = "featured";
let category = "all";
let query = "";
let orientation = "all";
let savedOnly = false;
let sort = "recommended";

let lastFocus = null;
let noticeTimer;
let filteredPhotos = [];
let currentPhotoId = null;

const uploadUrls = [];
let cleanupUploadDraft = null;

function persist() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(state));

        localStorage.setItem(
            "snapx-community-following",
            JSON.stringify(state.follows)
        );

        return true;
    } catch {
        return false;
    }
}

function notify(message) {
    clearTimeout(noticeTimer);

    $("siteNotice").textContent = message;

    noticeTimer = setTimeout(() => {
        $("siteNotice").textContent = "";
    }, 4000);
}

function saveAction(message) {
    notify(
        message +
        (
            persist()
                ? " Saved in this browser."
                : " Saved for this visit only."
        )
    );
}

function personFor(photo) {
    return people.find(person => person.id === photo.creator) || {
        id: "you",
        name: state.profile?.name || "You",
        location: "Your local preview",
        specialty: label(photo.category),
        avatar: "photo-1506794778202-cad84cf45f1d"
    };
}


/* ================= SHARED DIALOG ================= */

function openDialog(title) {
    $("siteDialog").classList.remove("photo-preview-dialog");

    cleanupUploadDraft?.();
    lastFocus = document.activeElement;
    $("siteDialogTitle").textContent = title;
    $("siteDialogBody").replaceChildren();

    if (!$("siteDialog").open) {
        $("siteDialog").showModal();
    }

    document.body.style.overflow = "hidden";

    $("closeSiteDialog").focus();
}

function copy(text) {
    const paragraph = node("p", "dialog-copy", text);

    $("siteDialogBody").append(paragraph);

    return paragraph;
}

$("closeSiteDialog").addEventListener("click", () => {
    $("siteDialog").close();
});

$("siteDialog").addEventListener("close", () => {
    cleanupUploadDraft?.();
    document.body.style.overflow = "";

    if (lastFocus?.isConnected) {
        lastFocus.focus();
        return;
    }

    const target = currentPhotoId
        ? document.querySelector(
            `[data-photo-id="${currentPhotoId}"]`
        )
        : null;

    (target || $("discoverSearch")).focus();
});

$("siteDialog").addEventListener("click", event => {
    if (event.target !== $("siteDialog")) return;

    const bounds = event.target.getBoundingClientRect();

    const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (outside) event.target.close();
});


/* ================= NAVIGATION ================= */

const nav = $("navLinks");
const menu = $("menuToggle");

const dropdowns = document.querySelectorAll(".nav-item.dropdown");

function closeDropdowns() {
    dropdowns.forEach(dropdown => {
        dropdown.classList.remove("open");

        dropdown.querySelector(".nav-trigger").setAttribute(
            "aria-expanded",
            "false"
        );
    });
}

function setMenu(open) {
    nav.classList.toggle("show", open);

    menu.setAttribute("aria-expanded", String(open));

    menu.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
    );

    menu.querySelector("i").className = open
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
}

menu.addEventListener("click", () => {
    const open = !nav.classList.contains("show");

    closeDropdowns();
    setMenu(open);
});

dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector(".nav-trigger");

    trigger.addEventListener("click", () => {
        const open = !dropdown.classList.contains("open");

        closeDropdowns();

        dropdown.classList.toggle("open", open);

        trigger.setAttribute("aria-expanded", String(open));
    });

    dropdown.addEventListener("focusout", event => {
        if (!dropdown.contains(event.relatedTarget)) {
            dropdown.classList.remove("open");

            trigger.setAttribute("aria-expanded", "false");
        }
    });
});

document.addEventListener("click", event => {
    if (!event.target.closest(".dropdown")) closeDropdowns();
    if (!event.target.closest(".navbar")) setMenu(false);
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        closeDropdowns();
        setMenu(false);
    });
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || $("siteDialog").open) return;

    const trigger = document.querySelector(
        ".nav-item.open .nav-trigger"
    );

    const mobileWasOpen = nav.classList.contains("show");

    closeDropdowns();
    setMenu(false);

    if (mobileWasOpen) menu.focus();
    else trigger?.focus();
});

const header = document.querySelector(".navbar");

new ResizeObserver(() => {
    document.documentElement.style.setProperty(
        "--header-height",
        `${header.offsetHeight}px`
    );
}).observe(header);

matchMedia("(max-width: 800px)").addEventListener("change", () => {
    closeDropdowns();
    setMenu(false);
});


/* ================= DISCOVERY CONTROLS ================= */

["featured", "latest", "trending", "following"].forEach(value => {
    const tab = button(label(value), "", () => {
        feed = value;
        render();
    });

    tab.dataset.value = value;

    $("feedTabs").append(tab);
});

["all", ...categories].forEach(value => {
    const tab = button(label(value), "", () => {
        category = value;
        render();
    });

    tab.dataset.value = value;

    $("categoryTabs").append(tab);
});

function syncSearch(value) {
    query = value.trim().toLowerCase();

    $("discoverSearch").value = value;
    $("headerSearch").value = value;

    render();
}

$("discoverSearch").addEventListener("input", event => {
    syncSearch(event.target.value);
});

$("headerSearch").addEventListener("input", event => {
    syncSearch(event.target.value);
});

$("headerSearch").addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    $("discover").scrollIntoView();

    $("discoverSearch").focus({ preventScroll: true });
});

$("sortPhotos").addEventListener("change", event => {
    sort = event.target.value;
    render();
});

function reset() {
    feed = "featured";
    category = "all";
    query = "";
    orientation = "all";
    savedOnly = false;
    sort = "recommended";

    $("sortPhotos").value = sort;
    $("discoverSearch").value = "";
    $("headerSearch").value = "";

    render();
}

$("resetDiscovery").addEventListener("click", () => {
    reset();
    $("discoverSearch").focus();
});

$("findCreators").addEventListener("click", openCreators);


/* ================= RENDER DISCOVERY ================= */

function render() {
    filteredPhotos = allPhotos.filter(photo => {
        const creator = personFor(photo);

        const searchableText = [
    photo.title,
    photo.category,
    creator.name,
    creator.location,
    photo.location || "",
    photo.caption || "",
    photo.equipment || ""
].join(" ").toLowerCase();

        return (
            (category === "all" || photo.category === category) &&
            (feed !== "following" || state.follows.includes(photo.creator)) &&
            (orientation === "all" || photo.orientation === orientation) &&
            (!savedOnly || state.saves.includes(photo.id)) &&
            searchableText.includes(query)
        );
    });

    const effectiveSort =
        sort !== "recommended"
            ? sort
            : feed === "latest"
                ? "latest"
                : feed === "trending"
                    ? "popular"
                    : "featured";

    filteredPhotos.sort((a, b) => {
        if (effectiveSort === "latest") {
            return b.created - a.created;
        }

        if (effectiveSort === "popular") {
            return (
                b.likes + Number(state.likes.includes(b.id))
            ) - (
                a.likes + Number(state.likes.includes(a.id))
            );
        }

        return a.featured - b.featured;
    });

    ["feedTabs", "categoryTabs"].forEach(id => {
        $(id).querySelectorAll("button").forEach(tab => {
            tab.setAttribute(
                "aria-pressed",
                String(
                    tab.dataset.value === (
                        id === "feedTabs" ? feed : category
                    )
                )
            );
        });
    });

    $("filterCount").textContent =
        Number(orientation !== "all") + Number(savedOnly) || "";

    $("discoveryStatus").textContent =
        `${filteredPhotos.length} photographs · ${label(feed)}` +
        (category !== "all" ? ` · ${label(category)}` : "");

    $("discoveryGrid").replaceChildren();

    const fragment = document.createDocumentFragment();

    filteredPhotos.forEach(photo => {
        fragment.append(createCard(photo));
    });

    $("discoveryGrid").append(fragment);

    $("discoveryEmpty").hidden = filteredPhotos.length !== 0;

    $("emptyDescription").textContent =
        feed === "following"
            ? "Follow photographers to see their work here, or adjust your filters."
            : "Try another search or reset your filters.";

   const accountName = state.profile?.name?.trim() || "";

$("accountButton").textContent = accountName
    ? Array.from(accountName)[0].toLocaleUpperCase()
    : "?";

$("accountButton").setAttribute(
    "aria-label",
    accountName
        ? `Open profile for ${accountName}`
        : "Open demo profile"
);

$("accountButton").title = accountName
    ? accountName
    : "Your demo profile";
}


/* ================= PHOTO CARDS ================= */

function createCard(photo) {
    const creator = personFor(photo);

    const article = node("article", "discovery-card");

    const visual = node("div", "discovery-photo");

    const open = button("", "open-photo", () => {
        openPhoto(photo.id);
    });

    open.dataset.photoId = photo.id;

    open.setAttribute("aria-label", `Open ${photo.title}`);

    const img = picture(photo.image, photo.title);

    img.width = 800;
    img.height = 600;

    img.addEventListener("error", () => {
        if (!open.querySelector(".image-failure")) {
            open.append(
                node(
                    "span",
                    "image-failure",
                    "Image unavailable · Open to retry"
                )
            );
        }
    }, { once: true });

    open.append(img);

    const save = button("", "discovery-save", () => {
        toggle(state.saves, photo.id);

        syncPhotoButtons(photo.id);

        saveAction(
            state.saves.includes(photo.id)
                ? "Photo saved."
                : "Photo removed from saved."
        );

        if (savedOnly) render();
    });

    save.dataset.save = photo.id;

    visual.append(open, save);

    const meta = node("div", "discovery-meta");

    const profile = button("", "creator-button", () => {
        openCreator(creator);
    });

    profile.append(
        picture(imageUrl(creator.avatar, 80), ""),
        node("span", "", creator.name)
    );

    const like = button("", "discovery-like", () => {
        toggle(state.likes, photo.id);

        syncPhotoButtons(photo.id);

        saveAction(
            state.likes.includes(photo.id)
                ? "Photo liked."
                : "Like removed."
        );
    });

    like.dataset.like = photo.id;

    meta.append(profile, like);

    article.append(visual, meta);

    setPhotoButton(save, "save", photo);
    setPhotoButton(like, "like", photo);

    return article;
}

function setPhotoButton(element, type, photo) {
    const active = state[
        type === "save" ? "saves" : "likes"
    ].includes(photo.id);

    element.setAttribute("aria-pressed", String(active));

    const action = type === "save"
        ? (active ? "Unsave" : "Save")
        : (active ? "Unlike" : "Like");

    element.setAttribute(
        "aria-label",
        `${action} ${photo.title}`
    );

    element.textContent = type === "save"
        ? (active ? "▣" : "▢")
        : `${active ? "♥" : "♡"} ${
            (photo.likes + Number(active)).toLocaleString()
        }`;
}

function syncPhotoButtons(id) {
    const photo = allPhotos.find(photo => photo.id === id);

    if (!photo) return;

    document.querySelectorAll("[data-save], [data-like]").forEach(element => {
        if (element.dataset.save === id) {
            setPhotoButton(element, "save", photo);
        }

        if (element.dataset.like === id) {
            setPhotoButton(element, "like", photo);
        }
    });
}


/* ================= PHOTO PREVIEW ================= */

function creatorProfileLink(person) {
    if (person.id === "you") {
        return button(
            "Your local profile",
            "",
            () => $("accountButton").click()
        );
    }

    const link = node(
        "a",
        "discover-profile-link",
        "View full profile ↗"
    );

    link.href =
        "profile.html?id=" +
        encodeURIComponent(person.id);

    return link;
}

function openPhoto(id, expandWork = false) {
    const photo = allPhotos.find(item => item.id === id);

    if (!photo) return;

    currentPhotoId = id;

    openDialog(photo.title);

    $("siteDialog").classList.add("photo-preview-dialog");
    const creator = personFor(photo);

    /* CREATOR INFORMATION */

    const identity = node(
        "div",
        "discover-dialog-creator"
    );

    identity.append(
        picture(imageUrl(creator.avatar, 80), ""),

        node("strong", "", creator.name),

        node(
            "span",
            "",
            `${creator.specialty} · ${creator.location}`
        )
    );

    $("siteDialogBody").append(
        picture(
            photo.image,
            photo.title,
            "dialog-photo"
        ),
        identity
    );

    copy(`${label(photo.category)} · ${photo.title}`);
    showUploadedPhotoDetails(photo);

    /* LIKE AND SAVE */

    const actions = node("div", "dialog-controls");

    const like = button("", "", () => {
        toggle(state.likes, photo.id);

        syncPhotoButtons(photo.id);

        saveAction("Like updated.");
    });

    like.dataset.like = id;

    const save = button("", "", () => {
        toggle(state.saves, photo.id);

        syncPhotoButtons(photo.id);

        saveAction("Saved collection updated.");

        if (savedOnly) render();
    });

    save.dataset.save = id;

    setPhotoButton(like, "like", photo);
    setPhotoButton(save, "save", photo);

    /* MORE PHOTOS BY THIS CREATOR */

    const work = node(
        "section",
        "discover-more-work"
    );

    work.id = "discoverMoreWork";
    work.hidden = !expandWork;

    work.setAttribute(
        "aria-labelledby",
        "discoverMoreWorkTitle"
    );

    const heading = node(
        "h3",
        "",
        "More by this photographer"
    );

    heading.id = "discoverMoreWorkTitle";

    work.append(
        heading,

        node(
            "p",
            "dialog-copy",
            "Sample portfolio images for this demo creator."
        )
    );

    const grid = node(
        "div",
        "discover-work-grid"
    );

    const morePhotos = allPhotos
        .filter(item => {
            return (
                item.creator === creator.id &&
                item.id !== photo.id
            );
        })
        .sort((a, b) => b.created - a.created);

    morePhotos.forEach(item => {
        const open = button(
            "",
            "discover-work-item",
            () => {
                const originalFocus = lastFocus;

                openPhoto(item.id, true);

                lastFocus = originalFocus;

                $("siteDialog").scrollTop = 0;
            }
        );

        open.setAttribute(
            "aria-label",
            `View ${item.title}`
        );

        open.append(
            picture(item.image, item.title),
            node("span", "", item.title)
        );

        grid.append(open);
    });

    if (morePhotos.length) {
        work.append(grid);
    } else {
        work.append(
            node(
                "p",
                "dialog-copy",
                "No other photos from this creator yet."
            )
        );
    }

    /* EXPAND OR HIDE THE GALLERY */

    const more = button("", "", () => {
        work.hidden = !work.hidden;

        updateMoreButton();
    });

    more.setAttribute(
        "aria-controls",
        work.id
    );

    function updateMoreButton() {
        more.textContent = work.hidden
            ? "More by this photographer ↓"
            : "Hide more photos ↑";

        more.setAttribute(
            "aria-expanded",
            String(!work.hidden)
        );
    }

    updateMoreButton();

    /* DIALOG BUTTONS */

    actions.append(
        like,
        save,
        followButton(creator),
        more,
        creatorProfileLink(creator)
    );

    $("siteDialogBody").append(
        actions,
        work
    );

    copy(
        "Sample photographs and fictional creator metadata. " +
        "Image ownership remains with the original photographers."
    );
}
/* ================= FOLLOWS AND PROFILES ================= */

function updateFollow(element, id) {
    const active = state.follows.includes(id);

    element.textContent = active ? "Following ✓" : "Follow +";

    element.setAttribute("aria-pressed", String(active));
}

function followButton(person) {
    const element = button("", "", () => {
        if (person.id === "you") {
            notify("This is your local preview profile.");
            return;
        }

        toggle(state.follows, person.id);

        document.querySelectorAll("[data-follow]").forEach(button => {
            if (button.dataset.follow === person.id) {
                updateFollow(button, person.id);
            }
        });

        render();

        saveAction(
            state.follows.includes(person.id)
                ? "Photographer followed."
                : "Photographer unfollowed."
        );
    });

    element.dataset.follow = person.id;

    updateFollow(element, person.id);

    return element;
}

function openCreator(person) {
    openDialog(person.name);

    copy(`${person.specialty} · ${person.location}`);

    copy(
        "Demo photographer profile. Follow this creator to include " +
        "their photographs in the Following tab."
    );

    const actions = node("div", "dialog-controls");

    actions.append(
    followButton(person),
    creatorProfileLink(person)
);

    $("siteDialogBody").append(actions);

    const grid = node("div", "profile-previews");

    allPhotos
        .filter(photo => photo.creator === person.id)
        .slice(0, 6)
        .forEach(photo => {
            const open = button("", "open-photo", () => {
                const focus = lastFocus;

                openPhoto(photo.id);

                lastFocus = focus;
            });

            open.setAttribute("aria-label", `Open ${photo.title}`);

            open.append(picture(photo.image, photo.title));

            grid.append(open);
        });

    $("siteDialogBody").append(grid);
}

function openCreators() {
    openDialog("Find photographers");

    copy(
        "Follow a photographer to see their work in your Following feed."
    );

    people.forEach(person => {
        const row = node("div", "creator-row");

        row.append(
            node(
                "p",
                "",
                `${person.name} · ${person.specialty} · ${person.location}`
            ),
            followButton(person)
        );

        $("siteDialogBody").append(row);
    });
}


/* ================= FILTER DIALOG ================= */

$("filterButton").addEventListener("click", () => {
    openDialog("Filter photographs");

    const form = node("form", "site-form");

    form.innerHTML = `
        <label>
            Orientation
            <select name="orientation">
                <option value="all">All orientations</option>
                <option value="landscape">Landscape</option>
                <option value="portrait">Portrait</option>
            </select>
        </label>

        <label class="check-label">
            <input type="checkbox" name="saved">
            <span>Show saved photographs only</span>
        </label>

        <button class="form-submit" type="submit">
            Apply filters
        </button>
    `;

    form.elements.orientation.value = orientation;
    form.elements.saved.checked = savedOnly;

    form.addEventListener("submit", event => {
        event.preventDefault();

        orientation = form.elements.orientation.value;
        savedOnly = form.elements.saved.checked;

        render();

        $("siteDialog").close();
    });

    $("siteDialogBody").append(form);
});


/* ================= LOCAL PROFILE ================= */

$("accountButton").addEventListener("click", () => {
    openDialog(
        state.profile ? "Your local profile" : "Join the Snapx preview"
    );

    copy(
        "Create a display name for this browser. " +
        "This is a local demo profile, not an online account."
    );

    /* LIBRARY AND SHOP SHORTCUTS */

const shortcuts = node(
    "nav",
    "account-shortcuts"
);

shortcuts.setAttribute(
    "aria-label",
    "Your library and resources"
);

const libraryLink = node(
    "a",
    "account-shortcut"
);

libraryLink.href = "library.html";

libraryLink.append(
    node(
        "strong",
        "",
        "My Library ↗"
    ),

    node(
        "small",
        "",
        "Saved photos, collections, creators, and resources"
    )
);

const shopLink = node(
    "a",
    "account-shortcut"
);

shopLink.href = "shop.html";

shopLink.append(
    node(
        "strong",
        "",
        "Shop resources ↗"
    ),

    node(
        "small",
        "",
        "Browse photography guides, templates, and kits"
    )
);

shortcuts.append(
    libraryLink,
    shopLink
);

$("siteDialogBody").append(shortcuts);

    const form = node("form", "site-form");

    form.innerHTML = `
        <label>
            Display name
            <input
                name="displayName"
                maxlength="60"
                autocomplete="nickname"
                required
            >
        </label>

        <button class="form-submit" type="submit">
            Save profile
        </button>
    `;

    form.elements.displayName.value = state.profile?.name || "";

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = form.elements.displayName.value.trim();

        if (!name) {
            notify("Enter a display name.");
            return;
        }

       const saved = saveSharedProfile(name);

render();

notify(
    saved
        ? "Profile updated across Snapx in this browser."
        : "Profile updated for this visit; browser storage could not be fully updated."
);

        $("siteDialog").close();
    });

    $("siteDialogBody").append(form);

    if (state.profile) {
        $("siteDialogBody").append(
            button("Remove local profile", "filter-button", () => {
    const saved = saveSharedProfile("");

render();

notify(
    saved
        ? "Local profile removed across Snapx in this browser."
        : "Profile removed for this visit; browser storage could not be fully updated."
);

                $("siteDialog").close();
            })
        );
    }
});


/* ================= LOCAL PHOTO UPLOAD ================= */

$("uploadButton").addEventListener("click", () => {
    openDialog("Share the frame. Tell the story.");

    const dialog = $("siteDialog");
    dialog.classList.add("upload-dialog");

    copy(
        "Add a photograph and the thinking behind it. " +
        "This preview stays in Discover for this visit only. " +
        "Nothing is uploaded to a server."
    );

    const form = node("form", "site-form upload-form");
    form.noValidate = true;

    form.innerHTML = `
        <div class="upload-layout">
            <section
                class="upload-media"
                aria-label="Choose and preview a photograph"
            >
                <div class="upload-drop-zone">
                    <span class="upload-symbol" aria-hidden="true">↥</span>

                    <h3>Your next frame starts here.</h3>

                    <p>
                        Drop one photo here, or choose it from your device.
                    </p>

                    <p class="upload-file-hint">
                        JPEG, PNG or WebP · maximum 5 MB
                    </p>

                    <button
                        class="primary-btn"
                        type="button"
                        data-choose-photo
                    >
                        Choose a photo
                    </button>

                    <input
                        class="sr-only"
                        name="photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        aria-label="Choose a photograph"
                    >

                    <img
                        class="upload-preview-image"
                        alt="Selected photograph preview"
                        hidden
                    >
                </div>

                <p
                    class="upload-file-status"
                    role="status"
                    aria-live="polite"
                >
                    No photo selected.
                </p>

                <button
                    class="filter-button"
                    type="button"
                    data-remove-photo
                    hidden
                >
                    Remove selected photo
                </button>
            </section>

            <div class="upload-fields">
                <label>
                    Photo title
                    <span class="upload-required">Required</span>

                    <input
                        name="title"
                        maxlength="100"
                        placeholder="Give your photograph a name"
                        required
                    >
                </label>

                <div class="upload-field-row">
                    <label>
                        Category
                        <select name="category"></select>
                    </label>

                    <label>
                        Location
                        <span class="upload-optional">Optional</span>

                        <input
                            name="location"
                            maxlength="100"
                            placeholder="City or state"
                        >
                    </label>
                </div>

                <label>
                    The story behind this frame
                    <span class="upload-optional">Optional</span>

                    <textarea
                        name="caption"
                        rows="3"
                        maxlength="1200"
                        placeholder="What caught your attention? What would you like people to notice?"
                    ></textarea>
                </label>

                <fieldset class="upload-device-options">
                    <legend>What did you shoot with?</legend>

                    <label>
                        <input
                            type="radio"
                            name="captureDevice"
                            value="phone"
                            checked
                        >
                        Phone
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="captureDevice"
                            value="camera"
                        >
                        Camera
                    </label>
                </fieldset>

                <label>
                    Device or equipment
                    <span class="upload-optional">Optional</span>

                    <input
                        name="equipment"
                        maxlength="120"
                        placeholder="e.g. iPhone 13 or Canon EOS with a 50mm lens"
                    >
                </label>

                <details class="upload-behind-frame">
                    <summary>
                        Behind the frame
                        <span>Optional learning notes</span>
                    </summary>

                    <div>
                        <label>
                            Light and composition

                            <textarea
                                name="lighting"
                                rows="3"
                                maxlength="800"
                                placeholder="Where was the light? How did you arrange the frame?"
                            ></textarea>
                        </label>

                        <label>
                            Capture settings

                            <input
                                name="settings"
                                maxlength="180"
                                placeholder="Shutter speed, aperture, ISO, or phone mode"
                            >
                        </label>

                        <label>
                            Editing steps

                            <textarea
                                name="editing"
                                rows="3"
                                maxlength="1200"
                                placeholder="Which app did you use, what did you change, and why? You can also say unedited."
                            ></textarea>
                        </label>
                    </div>
                </details>

                <label class="check-label">
                    <input
                        name="ownership"
                        type="checkbox"
                        required
                    >

                    <span>
                        I created this photograph or have permission to share it.
                    </span>
                </label>

                <p
                    class="form-error"
                    id="uploadFormError"
                    role="alert"
                ></p>

                <div class="upload-submit-actions">
                    <button class="form-submit" type="submit" disabled>
                        Add to Discover ↗
                    </button>

                    <button
                        class="filter-button"
                        type="button"
                        data-cancel-upload
                    >
                        Cancel
                    </button>
                </div>

                <p class="upload-session-note">
                    Local preview only. Your photo and notes disappear
                    when this page reloads.
                </p>
            </div>
        </div>
    `;

    const categorySelect = form.elements.category;

    categories.forEach(value => {
        const option = node(
            "option",
            "",
            value === "street" ? "Streets & Locals" : label(value)
        );

        option.value = value;
        categorySelect.append(option);
    });

    const input = form.elements.photo;
    const choose = form.querySelector("[data-choose-photo]");
    const remove = form.querySelector("[data-remove-photo]");
    const zone = form.querySelector(".upload-drop-zone");
    const preview = form.querySelector(".upload-preview-image");
    const status = form.querySelector(".upload-file-status");
    const error = form.querySelector(".form-error");
    const submit = form.querySelector('[type="submit"]');

    const draftUrls = new Set();

    let selected = null;
    let sequence = 0;
    let disposed = false;
    let dragDepth = 0;

    function releaseSelection() {
        draftUrls.forEach(url => URL.revokeObjectURL(url));
        draftUrls.clear();

        selected = null;

        preview.removeAttribute("src");
        preview.hidden = true;

        zone.classList.remove("has-photo");
        remove.hidden = true;

        choose.textContent = "Choose a photo";
        status.textContent = "No photo selected.";
        submit.disabled = true;
    }

    function cleanup() {
        disposed = true;
        sequence++;

        releaseSelection();
        dialog.classList.remove("upload-dialog");

        if (cleanupUploadDraft === cleanup) {
            cleanupUploadDraft = null;
        }
    }

    cleanupUploadDraft = cleanup;

    function showError(message, field) {
        error.textContent = message;

        if (field) {
            field.setAttribute("aria-invalid", "true");
            field.focus();
        }
    }

    async function selectFiles(files) {
        const token = ++sequence;

        releaseSelection();
        error.textContent = "";

        if (files.length !== 1) {
            showError("Choose one photograph at a time.");
            return;
        }

        const file = files[0];
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (
            !allowedTypes.includes(file.type) ||
            !file.size ||
            file.size > 5 * 1024 * 1024
        ) {
            showError(
                "Choose a JPEG, PNG or WebP image no larger than 5 MB."
            );
            return;
        }

        status.textContent = "Preparing your photo preview…";

        const url = URL.createObjectURL(file);
        draftUrls.add(url);

        const probe = new Image();
        probe.src = url;

        try {
            await probe.decode();
        } catch {
            draftUrls.delete(url);
            URL.revokeObjectURL(url);

            if (!disposed && token === sequence) {
                status.textContent = "No photo selected.";

                showError(
                    "This image could not be read. Please choose another photo."
                );
            }

            return;
        }

        if (
            disposed ||
            token !== sequence ||
            !form.isConnected
        ) {
            draftUrls.delete(url);
            URL.revokeObjectURL(url);
            return;
        }

        selected = {
            file,
            url,
            width: probe.naturalWidth,
            height: probe.naturalHeight
        };

        preview.src = url;
        preview.hidden = false;

        zone.classList.add("has-photo");
        choose.textContent = "Replace photo";
        remove.hidden = false;

        status.textContent =
            `${file.name} · ` +
            `${(file.size / 1024 / 1024).toFixed(2)} MB · ` +
            `${selected.width} × ${selected.height} px`;

        submit.disabled = false;
    }

    choose.addEventListener("click", () => input.click());

    input.addEventListener("change", () => {
        const files = [...input.files];

        input.value = "";

        if (files.length) {
            selectFiles(files);
        }
    });

    remove.addEventListener("click", () => {
        sequence++;
        releaseSelection();

        error.textContent = "";
        choose.focus();
    });

    form.querySelector("[data-cancel-upload]")
        .addEventListener("click", () => dialog.close());

    zone.addEventListener("dragenter", event => {
        event.preventDefault();

        dragDepth++;
        zone.classList.add("is-dragging");
    });

    zone.addEventListener("dragover", event => {
        event.preventDefault();

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = "copy";
        }
    });

    zone.addEventListener("dragleave", () => {
        dragDepth = Math.max(0, dragDepth - 1);

        if (!dragDepth) {
            zone.classList.remove("is-dragging");
        }
    });

    zone.addEventListener("drop", event => {
        event.preventDefault();

        dragDepth = 0;
        zone.classList.remove("is-dragging");

        selectFiles([...(event.dataTransfer?.files || [])]);
    });

    form.addEventListener("input", event => {
        event.target.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", event => {
        event.preventDefault();
        error.textContent = "";

        const title = form.elements.title.value.trim();

        if (!title) {
            showError(
                "Give your photograph a title.",
                form.elements.title
            );
            return;
        }

        if (!selected) {
            showError(
                "Choose a photograph before adding it to Discover.",
                choose
            );
            return;
        }

        if (!form.elements.ownership.checked) {
            showError(
                "Confirm that you created this photograph or have permission to share it.",
                form.elements.ownership
            );
            return;
        }

        const value = name => form.elements[name].value.trim();
        const now = Date.now();
        const url = selected.url;

        const photo = {
            id: "upload-" + (
                globalThis.crypto?.randomUUID?.() ||
                now + "-" + Math.random().toString(36).slice(2)
            ),

            image: url,
            title: title.slice(0, 100),
            category: categorySelect.value,
            creator: "you",
            likes: 0,
            featured: -now,
            created: now,

            orientation:
                selected.width >= selected.height
                    ? "landscape"
                    : "portrait",

            localUpload: true,
            location: value("location"),
            caption: value("caption"),
            device: form.elements.captureDevice.value,
            equipment: value("equipment"),
            lighting: value("lighting"),
            settings: value("settings"),
            editing: value("editing")
        };

        // Keep the accepted image available for this gallery visit.
        draftUrls.delete(url);
        uploadUrls.push(url);

        allPhotos.unshift(photo);
        reset();

        dialog.addEventListener("close", () => {
            $("discover").scrollIntoView({
                behavior: "instant",
                block: "start"
            });

            document.querySelector(
                `[data-photo-id="${photo.id}"]`
            )?.focus({ preventScroll: true });
        }, { once: true });

        dialog.close();

        notify(
            "Your photo and story were added to Discover for this visit."
        );
    });

    $("siteDialogBody").append(form);
});

function showUploadedPhotoDetails(photo) {
    if (!photo.localUpload) return;

    const panel = node("section", "upload-story-details");

    panel.setAttribute(
        "aria-label",
        "Your photograph and creative process"
    );

    const facts = node("dl", "upload-photo-facts");

    function fact(title, value) {
        if (!value) return;

        const row = node("div");

        row.append(
            node("dt", "", title),
            node("dd", "", value)
        );

        facts.append(row);
    }

    fact(
        "Captured with",
        photo.device === "phone" ? "Phone" : "Camera"
    );

    fact("Equipment", photo.equipment);
    fact("Location", photo.location);

    panel.append(facts);

    if (photo.caption) {
        panel.append(
            node("h3", "", "The story behind this frame"),
            node("p", "upload-note-text", photo.caption)
        );
    }

    if (photo.lighting || photo.settings || photo.editing) {
        const details = node("details", "upload-process");

        details.append(
            node("summary", "", "Behind the frame")
        );

        const notes = [
            ["Light and composition", photo.lighting],
            ["Capture settings", photo.settings],
            ["Editing steps", photo.editing]
        ];

        for (const [title, value] of notes) {
            if (!value) continue;

            details.append(
                node("h4", "", title),
                node("p", "upload-note-text", value)
            );
        }

        panel.append(details);
    }

    panel.append(
        node(
            "p",
            "upload-session-note",
            "Your local preview. This photograph and its notes disappear when the page reloads."
        )
    );

    $("siteDialogBody").append(panel);
}

window.addEventListener("pagehide", event => {
    if (!event.persisted) {
        uploadUrls.forEach(url => URL.revokeObjectURL(url));
    }
});


/* ================= NOTIFICATIONS ================= */

document.querySelector(".icon-btn").addEventListener("click", () => {
    openDialog("Notifications");

    copy(
        "You are up to date. This preview does not receive " +
        "live community notifications."
    );

    const savedCount = state.saves.filter(id =>
        allPhotos.some(photo => photo.id === id)
    ).length;

    copy(
        `${savedCount} saved discovery photos · ` +
        `${state.follows.length} followed photographers`
    );
});


/* ================= ORIGINAL TRENDING CONTROLS ================= */

document.querySelectorAll(".photo-grid .photo-card").forEach((card, index) => {
    const id = `home-trending-${index}`;

    const like = card.querySelector(".like-btn");
    const save = card.querySelector(".save-btn");

    function sync() {
        const liked = state.likes.includes(id);
        const saved = state.saves.includes(id);

        like.classList.toggle("liked", liked);
        save.classList.toggle("saved", saved);

        like.setAttribute("aria-pressed", String(liked));
        save.setAttribute("aria-pressed", String(saved));

        like.setAttribute(
            "aria-label",
            liked ? "Unlike photograph" : "Like photograph"
        );

        save.setAttribute(
            "aria-label",
            saved ? "Unsave photograph" : "Save photograph"
        );

        like.querySelector("i").className = liked
            ? "fa-solid fa-heart"
            : "fa-regular fa-heart";

        save.querySelector("i").className = saved
            ? "fa-solid fa-bookmark"
            : "fa-regular fa-bookmark";
    }

    like.addEventListener("click", () => {
        toggle(state.likes, id);
        sync();
        saveAction("Like updated.");
    });

    save.addEventListener("click", () => {
        toggle(state.saves, id);
        sync();
        saveAction("Saved photo updated.");
    });

    sync();
});


/* ================= SPOTLIGHT FOLLOW ================= */

const spotlightFollow = document.querySelector(".follow-btn");

spotlightFollow.dataset.follow = "Oluwafemi";

updateFollow(spotlightFollow, "Oluwafemi");

spotlightFollow.addEventListener("click", () => {
    toggle(state.follows, "Oluwafemi");

    document.querySelectorAll('[data-follow="Oluwafemi"]').forEach(element => {
        updateFollow(element, "Oluwafemi");
    });

    render();
    saveAction("Following updated.");
});


/* ================= ORIGINAL PHOTO PREVIEWS ================= */

document.querySelectorAll(
    ".photo-grid .photo-card > img, " +
    ".latest-gallery img, " +
    ".mini-gallery img, " +
    ".photographer-image"
).forEach(img => {
    img.classList.add("clickable-image");

    img.tabIndex = 0;

    img.setAttribute("role", "button");

    img.setAttribute(
        "aria-label",
        `Open ${img.alt || "photograph"}`
    );

    const open = () => {
        openDialog(img.alt || "Photograph");

        $("siteDialogBody").append(
            picture(img.src, img.alt, "dialog-photo")
        );
    };

    img.addEventListener("click", open);

    img.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
        }
    });
});


/* ================= COLLECTION PREVIEWS ================= */

document.querySelectorAll(".collection-card").forEach(card => {
    const title = card.querySelector("h3").textContent;

    card.tabIndex = 0;

    card.setAttribute("role", "button");

    card.setAttribute("aria-label", `Open ${title}`);

    const open = () => {
        openDialog(title);

        copy(
            "A sample collection preview. Explore the Community " +
            "page for more collections."
        );

        $("siteDialogBody").append(
            picture(
                card.querySelector("img").src,
                title,
                "dialog-photo"
            )
        );

        const link = node(
            "a",
            "primary-btn",
            "Explore community collections ↗"
        );

        link.href = "community.html#collections";

        $("siteDialogBody").append(link);
    };

    card.addEventListener("click", open);

    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
        }
    });
});


/* ================= FOOTER INFORMATION ================= */

const footerInfo = {
    "About snapX":
        "Snapx is a photography discovery community for exploring " +
        "images, meeting creators, and participating in creative challenges.",

    "Community Guidelines":
        "Share original work or work you have permission to use. " +
        "Credit creators, respect privacy, and keep feedback constructive.",

    "Contact":
        "Contact details have not been published yet. " +
        "This preview does not send messages.",

    "Privacy Policy":
        "This prototype stores likes, saved photo IDs, follows, and your " +
        "optional display name in browser local storage. Photo previews " +
        "remain in memory for this visit. External images, fonts, and " +
        "icons load from their providers. A production privacy policy " +
        "is still required.",

    "Terms of Service":
        "This is a frontend demonstration. It does not provide online " +
        "accounts or publication services. Photographer rights remain " +
        "with the original creators."
};

document.querySelectorAll('.footer a[href="#"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const title =
            link.textContent.trim() ||
            link.getAttribute("aria-label") ||
            "Snapx";

        openDialog(title);

        copy(
            footerInfo[title] ||
            `Snapx’s ${title} profile has not been connected yet.`
        );
    });
});


/* ================= INITIALIZE ================= */

render();

/* ================= MOBILE DISCOVER SEARCH ================= */

(() => {
    const toolbar = document.querySelector(
        ".discovery-toolbar"
    );

    const tabs = document.getElementById(
        "categoryTabs"
    );

    const input = document.getElementById(
        "discoverSearch"
    );

    const panel = input?.closest(
        ".discover-search"
    );

    if (!toolbar || !tabs || !input || !panel) return;

    // Prevent duplicate controls if this code is added twice.
    if (document.getElementById("mobileDiscoverSearch")) {
        return;
    }

    const mobile = window.matchMedia(
        "(max-width: 650px)"
    );

    let openedAt = 0;
    let startScroll = 0;
    let touchStart = null;

    panel.id = "discoverSearchPanel";

    /* SEARCH ICON */

    const toggle = document.createElement("button");

    toggle.id = "mobileDiscoverSearch";
    toggle.type = "button";
    toggle.className = "discovery-mobile-search";

    toggle.setAttribute(
        "aria-label",
        "Search photographs or creators"
    );

    toggle.setAttribute(
        "aria-controls",
        panel.id
    );

    toggle.setAttribute(
        "aria-expanded",
        "false"
    );

    toggle.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5"></circle>
            <path d="m16 16 4.5 4.5"></path>
        </svg>
    `;

    tabs.before(toggle);

    /* CULTURE CATEGORY LINK */

    const culture = document.createElement("a");

    culture.href = "culture.html";
    culture.className = "discover-culture-link";
    culture.textContent = "Culture";

    const allCategory = tabs.querySelector(
    'button[data-value="all"]'
);

if (allCategory) {
    allCategory.after(culture);
} else {
    tabs.prepend(culture);
}

    /* ACTIVE SEARCH INDICATOR */

    function updateIndicator() {
        const filtering = Boolean(
            input.value.trim()
        );

        toggle.classList.toggle(
            "has-query",
            filtering
        );

        toggle.setAttribute(
            "aria-label",
            filtering
                ? "Edit photo search: " + input.value.trim()
                : "Search photographs or creators"
        );
    }

    /* EXPAND OR COLLAPSE SEARCH */

    function setOpen(open, restoreFocus = false) {
        open = Boolean(
            open && mobile.matches
        );

        toolbar.classList.toggle(
            "mobile-search-open",
            open
        );

        toggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        if (open) {
            openedAt = performance.now();
            startScroll = window.scrollY;

            input.focus({
                preventScroll: true
            });

        } else if (
            mobile.matches &&
            document.activeElement === input
        ) {
            input.blur();
        }

        if (restoreFocus && mobile.matches) {
            toggle.focus({
                preventScroll: true
            });
        }

        updateIndicator();
    }

    toggle.addEventListener("click", () => {
        const alreadyOpen = toolbar.classList.contains(
            "mobile-search-open"
        );

        setOpen(!alreadyOpen);
    });

    input.addEventListener(
        "input",
        updateIndicator
    );

    /* ENTER OR ESCAPE CLOSES THE MOBILE SEARCH */

    input.addEventListener("keydown", event => {
        if (!mobile.matches) return;

        if (
            event.key === "Escape" ||
            event.key === "Enter"
        ) {
            event.preventDefault();

            setOpen(false, true);
        }
    });

    /* TAPPING OUTSIDE COLLAPSES SEARCH */

    document.addEventListener(
        "pointerdown",
        event => {
            if (!mobile.matches) return;

            if (
                panel.contains(event.target) ||
                toggle.contains(event.target)
            ) {
                return;
            }

            setOpen(false);
        }
    );

    /* SWIPING THROUGH PHOTOS COLLAPSES SEARCH */

    document.addEventListener(
        "touchstart",
        event => {
            if (
                !mobile.matches ||
                !event.touches.length
            ) {
                return;
            }

            if (
                panel.contains(event.target) ||
                toggle.contains(event.target)
            ) {
                touchStart = null;
                return;
            }

            touchStart = event.touches[0].clientY;
        },
        { passive: true }
    );

    document.addEventListener(
        "touchmove",
        event => {
            if (
                touchStart === null ||
                !event.touches.length
            ) {
                return;
            }

            const distance = Math.abs(
                event.touches[0].clientY - touchStart
            );

            if (distance > 12) {
                setOpen(false);
                touchStart = null;
            }
        },
        { passive: true }
    );

    /* PAGE SCROLL ALSO COLLAPSES SEARCH */

    window.addEventListener(
        "scroll",
        () => {
            if (!mobile.matches) return;

            if (
                !toolbar.classList.contains(
                    "mobile-search-open"
                )
            ) {
                return;
            }

            // Ignore initial movement while the keyboard opens.
            if (performance.now() - openedAt < 400) {
                return;
            }

            const distance = Math.abs(
                window.scrollY - startScroll
            );

            if (distance > 18) {
                setOpen(false);
            }
        },
        { passive: true }
    );

    /* KEEP HEADER SEARCH COMPATIBLE */

    const headerSearch = document.getElementById(
        "headerSearch"
    );

    headerSearch?.addEventListener(
        "input",
        updateIndicator
    );

    headerSearch?.addEventListener(
        "keydown",
        event => {
            if (
                event.key === "Enter" &&
                mobile.matches
            ) {
                setOpen(true);
            }
        },
        { capture: true }
    );

    /* RESET WHEN SWITCHING BETWEEN MOBILE AND DESKTOP */

    mobile.addEventListener(
        "change",
        () => setOpen(false)
    );

    updateIndicator();
})();