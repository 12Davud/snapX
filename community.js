"use strict";

/* ================= IMAGE HELPER ================= */

function imageUrl(id, width = 700) {

    return (
        `https://images.unsplash.com/${id}` +
        `?auto=format&fit=crop&w=${width}&q=80`
    );

}


/* ================= SAMPLE PHOTOGRAPHS ================= */

const photos = {
    city: "photo-1519608487953-e999c86e7455",
    architecture: "photo-1487958449943-2429e8be8625",
    mountain: "photo-1470770841072-f978cf4d019e",
    sunset: "photo-1470252649378-9c29740c9fa8",
    forest: "photo-1441974231531-c6227db76b6e",
    landscape: "photo-1500530855697-b586d89ba3ee",
    portraitOne: "photo-1534528741775-53994a69daeb",
    portraitTwo: "photo-1506794778202-cad84cf45f1d",
    portraitThree: "photo-1517841905240-472988babdf9",
    fashion: "photo-1529139574466-a303027c1d8b",
    building: "photo-1518005020951-eccb494ad742"
};


/* ================= DEMO PHOTOGRAPHERS ================= */

// Profiles and biographies are fictional example content.
// Stock portraits do not identify the named people.

const photographers = [

    {
        id: "Oluwafemi",
        name: "Oluwafemi David",
        handle: "@Oluwafemi.frames",
        location: "Lagos, Nigeria",
        specialty: "Street",
        avatar: photos.portraitTwo,
        cover: photos.city,

        bio:
            "Finding human stories in busy streets and " +
            "everyday moments.",

        experience: "5 years exploring street photography",
        equipment: "Mirrorless camera · 35mm lens",
        availability: "Open to creative collaborations",
        featured: true,

        gallery: [
            photos.city,
            photos.architecture,
            photos.sunset
        ],

        moments: [
            "City After Dark",
            "Lines Above",
            "Evening Light"
        ],

        manual: {
            title: "Finding Stories in Street Photography",

            introduction:
                "A sample guide to noticing meaningful moments " +
                "in everyday environments.",

            steps: [
                {
                    title: "Observe before you shoot",
                    text:
                        "Spend a few minutes watching the scene. " +
                        "Notice where people move, where the light " +
                        "falls, and which details repeat."
                },
                {
                    title: "Build a clear composition",
                    text:
                        "Look for a background that supports your " +
                        "subject. Avoid distractions around the " +
                        "edges of the frame."
                },
                {
                    title: "Wait for the moment",
                    text:
                        "Once the composition works, wait for a " +
                        "gesture, expression, or interaction that " +
                        "gives it meaning."
                }
            ]
        }
    },

    {
        id: "ella",
        name: "Ella Martins",
        handle: "@ella.portraits",
        location: "Accra, Ghana",
        specialty: "Portraits",
        avatar: photos.portraitOne,
        cover: photos.portraitThree,

        bio:
            "Exploring expression, identity, and the beauty " +
            "of natural light.",

        experience: "4 years working with natural light",
        equipment: "DSLR camera · 85mm lens",
        availability: "Available for portrait sessions",
        featured: true,

        gallery: [
            photos.portraitOne,
            photos.portraitThree,
            photos.portraitTwo
        ],

        moments: [
            "Quiet Confidence",
            "A Natural Smile",
            "The Human Element"
        ],

        manual: {
            title: "A Simple Guide to Natural-Light Portraits",

            introduction:
                "A sample guide to making portraits with soft " +
                "light and a relaxed subject.",

            steps: [
                {
                    title: "Find soft light",
                    text:
                        "Try open shade or a large window. Watch " +
                        "the direction of the light and how it " +
                        "shapes the face."
                },
                {
                    title: "Help your subject feel comfortable",
                    text:
                        "Start with a conversation. Give simple " +
                        "prompts instead of asking for a perfect pose."
                },
                {
                    title: "Check focus and background",
                    text:
                        "Keep the eyes sharp and look for background " +
                        "objects that compete with the face."
                }
            ]
        }
    },

    {
        id: "james",
        name: "James Okafor",
        handle: "@james.spaces",
        location: "Abuja, Nigeria",
        specialty: "Architecture",
        avatar: photos.portraitTwo,
        cover: photos.architecture,

        bio:
            "A love for clean lines, unexpected angles, " +
            "and thoughtful spaces.",

        experience: "6 years photographing built spaces",
        equipment: "Mirrorless camera · Wide-angle lens",
        availability: "Open to architecture projects",
        featured: false,

        gallery: [
            photos.architecture,
            photos.building,
            photos.city
        ],

        moments: [
            "Clean Lines",
            "Looking Up",
            "Urban Rhythm"
        ],

        manual: {
            title: "Stronger Architectural Compositions",

            introduction:
                "A sample guide to finding balance and structure " +
                "in photographs of buildings.",

            steps: [
                {
                    title: "Study the geometry",
                    text:
                        "Look for repeated shapes, leading lines, " +
                        "and relationships between positive and " +
                        "negative space."
                },
                {
                    title: "Watch your camera angle",
                    text:
                        "Keep the camera level when you want " +
                        "straight verticals. Tilt deliberately when " +
                        "perspective distortion supports the photograph."
                },
                {
                    title: "Return in different light",
                    text:
                        "Side lighting can reveal texture, while " +
                        "softer light can simplify the overall shape."
                }
            ]
        }
    },

    {
        id: "amara",
        name: "Amara Bello",
        handle: "@amara.outdoors",
        location: "Nairobi, Kenya",
        specialty: "Nature",
        avatar: photos.portraitThree,
        cover: photos.mountain,

        bio:
            "Following quiet trails and collecting moments " +
            "in the wild.",

        experience: "5 years exploring landscapes",
        equipment: "Weather-sealed camera · Tripod",
        availability: "Open to outdoor collaborations",
        featured: true,

        gallery: [
            photos.mountain,
            photos.forest,
            photos.landscape
        ],

        moments: [
            "Beyond the Horizon",
            "Into the Forest",
            "Room to Breathe"
        ],

        manual: {
            title: "Planning a Landscape Photograph",

            introduction:
                "A sample guide to preparing for a thoughtful " +
                "landscape photography session.",

            steps: [
                {
                    title: "Plan the location",
                    text:
                        "Check access, weather, and sunrise or sunset " +
                        "direction. Leave enough time to explore safely."
                },
                {
                    title: "Find a foreground",
                    text:
                        "A useful foreground can introduce depth and " +
                        "guide the viewer toward the main subject."
                },
                {
                    title: "Protect the environment",
                    text:
                        "Stay on permitted paths and leave the " +
                        "location as you found it."
                }
            ]
        }
    },

    {
        id: "nina",
        name: "Nina Cole",
        handle: "@nina.editorial",
        location: "London, United Kingdom",
        specialty: "Fashion",
        avatar: photos.portraitOne,
        cover: photos.fashion,

        bio:
            "Colour, movement, and personal style through " +
            "an editorial lens.",

        experience: "4 years creating editorial stories",
        equipment: "Mirrorless camera · 50mm lens",
        availability: "Available for fashion collaborations",
        featured: false,

        gallery: [
            photos.fashion,
            photos.portraitOne,
            photos.portraitThree
        ],

        moments: [
            "Personal Style",
            "Bold Expression",
            "Soft Contrast"
        ],

        manual: {
            title: "Planning Your First Fashion Shoot",

            introduction:
                "A sample guide to turning a simple creative idea " +
                "into a coordinated fashion session.",

            steps: [
                {
                    title: "Choose one clear direction",
                    text:
                        "Create a small mood board covering colour, " +
                        "styling, location, and the feeling you want."
                },
                {
                    title: "Coordinate with your team",
                    text:
                        "Agree on timing, responsibilities, image " +
                        "usage, and expectations before the shoot."
                },
                {
                    title: "Capture variety",
                    text:
                        "Mix wider frames, closer portraits, and " +
                        "details while keeping the visual direction " +
                        "consistent."
                }
            ]
        }
    },

    {
        id: "david",
        name: "David Mensah",
        handle: "@david.stories",
        location: "Cape Town, South Africa",
        specialty: "Documentary",
        avatar: photos.portraitTwo,
        cover: photos.landscape,

        bio:
            "Looking closer at places, shared experiences, " +
            "and daily life.",

        experience: "7 years documenting everyday life",
        equipment: "Compact camera · 35mm lens",
        availability: "Open to documentary projects",
        featured: false,

        gallery: [
            photos.landscape,
            photos.city,
            photos.building
        ],

        moments: [
            "Along the Way",
            "A City Story",
            "Shared Spaces"
        ],

        manual: {
            title: "Building a Documentary Photo Story",

            introduction:
                "A sample guide to creating a small, thoughtful " +
                "documentary sequence.",

            steps: [
                {
                    title: "Begin with a question",
                    text:
                        "Decide what you want to understand about a " +
                        "place or experience before deciding what " +
                        "to photograph."
                },
                {
                    title: "Gather different kinds of frames",
                    text:
                        "Include context, people, actions, and " +
                        "details so the story has more than one " +
                        "perspective."
                },
                {
                    title: "Edit with care",
                    text:
                        "Choose photographs that work together. " +
                        "Keep captions accurate and respect your subjects."
                }
            ]
        }
    }

];


/* ================= COLLECTION DATA ================= */

const collections = [

    {
        title: "After the City Wakes",

        description:
            "A demo collection exploring city lights, urban spaces, " +
            "and the atmosphere of life after sunset.",

        cover: photos.city,

        images: [
            photos.city,
            photos.architecture,
            photos.building
        ]
    },

    {
        title: "The Human Element",

        description:
            "Expressions and small moments that make a portrait " +
            "feel personal.",

        cover: photos.portraitOne,

        images: [
            photos.portraitOne,
            photos.portraitThree,
            photos.portraitTwo
        ]
    },

    {
        title: "Somewhere, Slower",

        description:
            "A little room to breathe: landscapes, soft light, " +
            "and quieter perspectives.",

        cover: photos.mountain,

        images: [
            photos.mountain,
            photos.forest,
            photos.sunset
        ]
    }

];


/* ================= ELEMENTS ================= */

const grid = document.getElementById("photographerGrid");

const featuredGrid = document.getElementById("featuredMemberGrid");

const search = document.getElementById("photographerSearch");

const filters = document.getElementById("specialtyFilters");

const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");

const collectionGrid = document.getElementById("collectionGrid");

const dialog = document.getElementById("previewDialog");

const dialogTitle = document.getElementById("dialogTitle");

const dialogLabel = document.getElementById("dialogLabel");

const dialogContent = document.getElementById("dialogContent");

const toast = document.getElementById("toast");

let activeSpecialty = "All";

let lastFocusedElement = null;

let toastTimer;


/* ================= FOLLOW STORAGE ================= */

const storageKey = "snapx-community-following";

let following = new Set();

try {

    const saved = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
    );

    if (Array.isArray(saved)) {

        following = new Set(
            saved.filter(id => {

                return photographers.some(person => {

                    return person.id === id;

                });

            })
        );

    }

} catch {

    following = new Set();

}


/* ================= STATUS MESSAGE ================= */

function notify(message) {

    window.clearTimeout(toastTimer);

    toast.textContent = message;

    toastTimer = window.setTimeout(() => {

        toast.textContent = "";

    }, 3500);

}


/* ================= FOLLOW BUTTON STATE ================= */

function updateFollowButton(button, person) {

    const isFollowing = following.has(person.id);

    button.textContent = isFollowing
        ? "Following ✓"
        : "Follow +";

    button.setAttribute(
        "aria-pressed",
        String(isFollowing)
    );

    button.setAttribute(
        "aria-label",
        `${isFollowing ? "Unfollow" : "Follow"} ${person.name}`
    );

}


/* ================= FOLLOW ACTION ================= */

function toggleFollow(person) {

    if (following.has(person.id)) {

        following.delete(person.id);

    } else {

        following.add(person.id);

    }

    let persisted = true;

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify([...following])
        );

    } catch {

        persisted = false;

    }

    const isFollowing = following.has(person.id);

    // Update all buttons belonging to this photographer.

    document.querySelectorAll("[data-follow]").forEach(button => {

        if (button.dataset.follow === person.id) {

            updateFollowButton(button, person);

        }

    });

    notify(
        `${isFollowing ? "Following" : "Unfollowed"} ${person.name}. ` +
        (
            persisted
                ? "Saved in this browser."
                : "Saved for this visit only."
        )
    );

}


/* ================= FILTER BUTTONS ================= */

const specialties = [
    "All",
    ...new Set(
        photographers.map(person => person.specialty)
    )
];

specialties.forEach(specialty => {

    const button = document.createElement("button");

    button.type = "button";

    button.textContent = specialty;

    button.setAttribute(
        "aria-pressed",
        String(specialty === activeSpecialty)
    );

    button.addEventListener("click", () => {

        activeSpecialty = specialty;

        filters.querySelectorAll("button").forEach(filter => {

            filter.setAttribute(
                "aria-pressed",
                String(filter === button)
            );

        });

        renderPhotographers();

    });

    filters.appendChild(button);

});


/* ================= PROFILE CARD ================= */

function createPhotographerCard(person) {

    const card = document.createElement("article");

    card.className = "photographer-card";

    // This template uses only the fixed sample data above.
    // If you later load user-created content, render it with textContent.

    card.innerHTML = `
        <img
            class="card-cover"
            src="${imageUrl(person.cover)}"
            alt="${person.specialty} portfolio preview"
            loading="lazy"
        >

        <div class="card-body">

            <div class="profile-identity">

                <img
                    class="avatar"
                    src="${imageUrl(person.avatar, 180)}"
                    alt="Sample profile image for ${person.name}"
                    loading="lazy"
                >

                ${
                    person.featured
                        ? '<span class="featured-badge">Featured member</span>'
                        : ""
                }

            </div>

            <h3>${person.name}</h3>

            <p class="profile-handle">
                ${person.handle}
            </p>

            <p class="card-location">
                ${person.location}
            </p>

            <span class="specialty">
                ${person.specialty}
            </span>

            <p class="card-bio">
                ${person.bio}
            </p>

            <dl class="profile-facts">

                <div>
                    <dt>Experience</dt>
                    <dd>${person.experience}</dd>
                </div>

                <div>
                    <dt>Equipment</dt>
                    <dd>${person.equipment}</dd>
                </div>

            </dl>

            <p class="profile-availability">
                <span aria-hidden="true"></span>
                ${person.availability}
            </p>

            <div class="card-actions">

                <button
                    type="button"
                    class="profile-button"
                >
                    View profile ↗
                </button>

                <button
                    type="button"
                    class="follow-button"
                    data-follow="${person.id}"
                ></button>

            </div>

            <section
                class="user-moments"
                aria-label="Top photos by ${person.name}"
            >

                <div class="profile-section-heading">
                    <h4>User moments</h4>
                    <span>Top photos</span>
                </div>

                <div class="moment-grid"></div>

            </section>

            <section class="profile-manual">

                <div class="profile-section-heading">
                    <h4>Featured manual</h4>
                    <span>Sample guide</span>
                </div>

                <button
                    type="button"
                    class="manual-button"
                >
                    <span>${person.manual.title}</span>
                    <span aria-hidden="true">↗</span>
                </button>

            </section>

        </div>
    `;

    card.querySelector(".profile-button").addEventListener(
    "click",
    () => {
        window.location.href =
            "profile.html?id=" + encodeURIComponent(person.id);
    }
);

    const followButton = card.querySelector(".follow-button");

    updateFollowButton(followButton, person);

    followButton.addEventListener("click", () => {

        toggleFollow(person);

    });

    const momentGrid = card.querySelector(".moment-grid");

    person.gallery.forEach((photoId, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "moment-button";

        button.setAttribute(
            "aria-label",
            `View ${person.moments[index]} by ${person.name}`
        );

        const image = document.createElement("img");

        image.src = imageUrl(photoId, 350);

        image.alt = person.moments[index];

        image.loading = "lazy";

        button.appendChild(image);

        button.addEventListener("click", () => {

            openUserMoment(person, index);

        });

        momentGrid.appendChild(button);

    });

    card.querySelector(".manual-button").addEventListener(
        "click",
        () => openManual(person)
    );

    return card;

}


/* ================= RENDER PHOTOGRAPHERS ================= */

function renderPhotographers() {

    const query = search.value.trim().toLowerCase();

    const matches = photographers.filter(person => {

        const matchesSpecialty =
            activeSpecialty === "All" ||
            person.specialty === activeSpecialty;

        const searchableText = [
            person.name,
            person.handle,
            person.location,
            person.specialty,
            person.bio
        ].join(" ").toLowerCase();

        return (
            matchesSpecialty &&
            searchableText.includes(query)
        );

    });

    grid.replaceChildren();

    matches.forEach(person => {

        grid.appendChild(
            createPhotographerCard(person)
        );

    });

    resultCount.textContent =
        `${matches.length} ` +
        `${matches.length === 1 ? "photographer" : "photographers"}`;

    emptyState.hidden = matches.length > 0;

}

search.addEventListener("input", renderPhotographers);

document.getElementById("resetSearch").addEventListener("click", () => {

    search.value = "";

    activeSpecialty = "All";

    filters.querySelectorAll("button").forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.textContent === "All")
        );

    });

    renderPhotographers();

    search.focus();

});


/* ================= FEATURED MEMBERS ================= */

function renderFeaturedMembers() {

    featuredGrid.replaceChildren();

    photographers
        .filter(person => person.featured)
        .forEach(person => {

            featuredGrid.appendChild(
                createPhotographerCard(person)
            );

        });

}


/* ================= DIALOG HELPERS ================= */

function openDialog(label, title) {

    lastFocusedElement = document.activeElement;

    dialogLabel.textContent = label;

    dialogTitle.textContent = title;

    dialogContent.replaceChildren();

    dialog.showModal();

    document.body.style.overflow = "hidden";

    document.getElementById("closeDialog").focus();

}

function addParagraph(text, className = "dialog-copy") {

    const paragraph = document.createElement("p");

    paragraph.className = className;

    paragraph.textContent = text;

    dialogContent.appendChild(paragraph);

}

function addPhotoGrid(images, description) {

    const photoGrid = document.createElement("div");

    photoGrid.className = "preview-gallery";

    images.forEach((id, index) => {

        const image = document.createElement("img");

        image.src = imageUrl(id);

        image.alt =
            `${description}, sample photograph ${index + 1}`;

        image.loading = "lazy";

        photoGrid.appendChild(image);

    });

    dialogContent.appendChild(photoGrid);

}


/* ================= FULL PROFILE ================= */

function openProfile(person) {

    openDialog(
        "PHOTOGRAPHER PROFILE",
        person.name
    );

    const introduction = document.createElement("div");

    introduction.className = "profile-dialog-intro";

    const avatar = document.createElement("img");

    avatar.className = "profile-dialog-avatar";

    avatar.src = imageUrl(person.avatar, 200);

    avatar.alt = `Sample profile image for ${person.name}`;

    const identity = document.createElement("div");

    const handle = document.createElement("strong");

    handle.textContent = person.handle;

    const location = document.createElement("p");

    location.textContent =
        `${person.specialty} · ${person.location}`;

    identity.append(handle, location);

    introduction.append(avatar, identity);

    dialogContent.appendChild(introduction);

    addParagraph(person.bio);

    addParagraph(
        `${person.experience}. ${person.availability}.`
    );

    addParagraph(`Equipment: ${person.equipment}`);

    const followButton = document.createElement("button");

    followButton.type = "button";

    followButton.className = "button dark dialog-follow";

    followButton.dataset.follow = person.id;

    updateFollowButton(followButton, person);

    followButton.addEventListener("click", () => {

        toggleFollow(person);

    });

    dialogContent.appendChild(followButton);

    const momentsHeading = document.createElement("h3");

    momentsHeading.className = "dialog-section-heading";

    momentsHeading.textContent = "User moments · Top photos";

    dialogContent.appendChild(momentsHeading);

    addPhotoGrid(person.gallery, person.specialty);

    const manualHeading = document.createElement("h3");

    manualHeading.className = "dialog-section-heading";

    manualHeading.textContent = "Featured manual";

    dialogContent.appendChild(manualHeading);

    appendManualContent(person);

    addParagraph(
        "Demo profile with fictional member details and sample " +
        "stock photographs. The guide is example content for " +
        "this prototype.",
        "demo-label"
    );

}


/* ================= USER MOMENT ================= */

function openUserMoment(person, index) {

    openDialog(
        "USER MOMENTS",
        person.moments[index]
    );

    const image = document.createElement("img");

    image.className = "moment-preview-image";

    image.src = imageUrl(person.gallery[index], 1400);

    image.alt = person.moments[index];

    dialogContent.appendChild(image);

    addParagraph(
        `${person.name} · ${person.specialty} · ${person.location}`
    );

    addParagraph(
        "Sample photograph displayed as part of this demo portfolio.",
        "demo-label"
    );

}


/* ================= FEATURED MANUAL ================= */

function appendManualContent(person) {

    const manual = document.createElement("article");

    manual.className = "manual-content";

    const title = document.createElement("h3");

    title.textContent = person.manual.title;

    const introduction = document.createElement("p");

    introduction.textContent = person.manual.introduction;

    const steps = document.createElement("ol");

    person.manual.steps.forEach(step => {

        const item = document.createElement("li");

        const heading = document.createElement("h4");

        heading.textContent = step.title;

        const description = document.createElement("p");

        description.textContent = step.text;

        item.append(heading, description);

        steps.appendChild(item);

    });

    manual.append(title, introduction, steps);

    dialogContent.appendChild(manual);

}

function openManual(person) {

    openDialog(
        "FEATURED MANUAL · SAMPLE GUIDE",
        person.manual.title
    );

    addParagraph(
        `From ${person.name}’s demo profile · ${person.specialty}`
    );

    appendManualContent(person);

}


/* ================= SPOTLIGHT ================= */

document.getElementById("spotlightProfile").addEventListener(
    "click",
    () => openProfile(photographers[0])
);


/* ================= COLLECTIONS ================= */

function renderCollections() {

    collectionGrid.replaceChildren();

    collections.forEach(collection => {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "collection-card";

        card.setAttribute(
            "aria-label",
            `Explore ${collection.title}`
        );

        const image = document.createElement("img");

        image.src = imageUrl(collection.cover);

        image.alt = "";

        image.loading = "lazy";

        const overlay = document.createElement("span");

        overlay.className = "collection-overlay";

        const count = document.createElement("small");

        count.textContent =
            `${collection.images.length} PHOTOGRAPHS`;

        const title = document.createElement("strong");

        title.textContent = `${collection.title} ↗`;

        overlay.append(count, title);

        card.append(image, overlay);

        card.addEventListener("click", () => {

            openDialog(
                "CURATED COLLECTION",
                collection.title
            );

            addParagraph(collection.description);

            addPhotoGrid(
                collection.images,
                collection.title
            );

        });

        collectionGrid.appendChild(card);

    });

}


/* ================= CHALLENGE BRIEF ================= */

document.getElementById("challengeDetails").addEventListener(
    "click",
    () => {

        openDialog(
            "COMMUNITY CHALLENGE",
            "Life in Motion"
        );

        addParagraph(
            "Create a photograph that captures movement. " +
            "Try freezing a split-second action, following a " +
            "moving subject, or exploring intentional motion blur."
        );

        const list = document.createElement("ul");

        list.className = "brief-list";

        [
            "Submit one original photograph you created.",
            "Include a short caption explaining your idea.",
            "Respect your subjects and obtain permission where needed.",
            "Keep editing focused on your creative interpretation.",
            "The submission deadline will be announced at launch."
        ].forEach(rule => {

            const item = document.createElement("li");

            item.textContent = rule;

            list.appendChild(item);

        });

        dialogContent.appendChild(list);

        addParagraph(
            "This first version previews the challenge brief. " +
            "Photo submissions and community voting will become " +
            "available when accounts and uploads are connected.",
            "demo-label"
        );

    }
);


/* ================= CLOSE DIALOG ================= */

document.getElementById("closeDialog").addEventListener(
    "click",
    () => dialog.close()
);

// Native dialog handles Escape and keeps keyboard focus inside.

dialog.addEventListener("close", () => {

    document.body.style.overflow = "";

    if (lastFocusedElement?.isConnected) {

        lastFocusedElement.focus();

    }

});

dialog.addEventListener("click", event => {

    if (event.target !== dialog) {

        return;

    }

    const bounds = dialog.getBoundingClientRect();

    const clickedOutside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (clickedOutside) {

        dialog.close();

    }

});


/* ================= INITIALIZE ================= */

renderPhotographers();

renderFeaturedMembers();

renderCollections();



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