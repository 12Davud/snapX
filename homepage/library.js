(() => {
    "use strict";

    /* ================= DISCOVER PHOTO CATALOGUE ================= */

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

    /* ================= PHOTOGRAPHER CATALOGUE ================= */

    const creators = [
        {
            id: "oluwafemi",
            name: "Oluwafemi David",
            location: "Lagos, Nigeria",
            specialty: "Street",
            gallery: [
                "photo-1519608487953-e999c86e7455",
                "photo-1487958449943-2429e8be8625",
                "photo-1470252649378-9c29740c9fa8"
            ],
            moments: [
                "City After Dark",
                "Lines Above",
                "Evening Light"
            ]
        },
        {
            id: "ella",
            name: "Ella Martins",
            location: "Accra, Ghana",
            specialty: "Portraits",
            gallery: [
                "photo-1534528741775-53994a69daeb",
                "photo-1517841905240-472988babdf9",
                "photo-1506794778202-cad84cf45f1d"
            ],
            moments: [
                "Quiet Confidence",
                "A Natural Smile",
                "The Human Element"
            ]
        },
        {
            id: "james",
            name: "James Okafor",
            location: "Abuja, Nigeria",
            specialty: "Architecture",
            gallery: [
                "photo-1487958449943-2429e8be8625",
                "photo-1518005020951-eccb494ad742",
                "photo-1519608487953-e999c86e7455"
            ],
            moments: [
                "Clean Lines",
                "Looking Up",
                "Urban Rhythm"
            ]
        },
        {
            id: "amara",
            name: "Amara Bello",
            location: "Nairobi, Kenya",
            specialty: "Nature",
            gallery: [
                "photo-1470770841072-f978cf4d019e",
                "photo-1441974231531-c6227db76b6e",
                "photo-1500530855697-b586d89ba3ee"
            ],
            moments: [
                "Beyond the Horizon",
                "Into the Forest",
                "Room to Breathe"
            ]
        },
        {
            id: "nina",
            name: "Nina Cole",
            location: "London, United Kingdom",
            specialty: "Fashion",
            gallery: [
                "photo-1529139574466-a303027c1d8b",
                "photo-1534528741775-53994a69daeb",
                "photo-1517841905240-472988babdf9"
            ],
            moments: [
                "Personal Style",
                "Bold Expression",
                "Soft Contrast"
            ]
        },
        {
            id: "david",
            name: "David Mensah",
            location: "Cape Town, South Africa",
            specialty: "Documentary",
            gallery: [
                "photo-1500530855697-b586d89ba3ee",
                "photo-1519608487953-e999c86e7455",
                "photo-1518005020951-eccb494ad742"
            ],
            moments: [
                "Along the Way",
                "A City Story",
                "Shared Spaces"
            ]
        }
    ];

    /* ================= STATE AND STORAGE ================= */

    const $ = id => document.getElementById(id);

    const keys = {
        discovery: "snapx-discovery-v1",
        following: "snapx-community-following",
        profilePhotos: "snapx-profile-saved-photos-v1",
        resources: "snapx-shop-saved-v1",
        account: "snapx-shared-profile",
        collections: "snapx-library-collections-v1"
    };

    let activeTab = "photos";
    let storageOK = true;
    let toastTimer;

    let selectedCollection = null;
    let editingCollection = null;
    let pickerPhoto = null;
    let returnToPicker = false;

    let dialogLocks = 0;
    let previousOverflow = "";
    let accountName = "";

    function read(key, fallback) {
        try {
            const value = localStorage.getItem(key);

            if (value === null) return fallback;

            try {
                return JSON.parse(value);
            } catch {
                return fallback;
            }
        } catch {
            storageOK = false;
            return fallback;
        }
    }

    function write(key, value) {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;
        } catch {
            storageOK = false;
            return false;
        }
    }

    function object(value) {
        return (
            value &&
            typeof value === "object" &&
            !Array.isArray(value)
        ) ? value : {};
    }

    function list(value) {
        return Array.isArray(value)
            ? value.filter(item => typeof item === "string")
            : [];
    }

    /* ================= GENERAL HELPERS ================= */

    function canonical(id) {
        const oldIds = [
            "tunde",
            "Oluwafemi",
            "Oluwafemi David",
            "oluwafemi david"
        ];

        return oldIds.includes(id)
            ? "oluwafemi"
            : id;
    }

    function person(id) {
        return creators.find(creator => {
            return creator.id === canonical(id);
        });
    }

    function make(tag, className, text) {
        const item = document.createElement(tag);

        if (className) {
            item.className = className;
        }

        if (text !== undefined) {
            item.textContent = text;
        }

        return item;
    }

    function button(text, action) {
        const item = make(
            "button",
            "button outline",
            text
        );

        item.type = "button";
        item.addEventListener("click", action);

        return item;
    }

    function link(text, href) {
        const item = make(
            "a",
            "button dark",
            text
        );

        item.href = href;

        return item;
    }

    function image(id) {
        const photoId = id.startsWith("photo-")
            ? id
            : "photo-" + id;

        return (
            `https://images.unsplash.com/${photoId}` +
            "?auto=format&fit=crop&w=900&q=80"
        );
    }

    function notify(text) {
        clearTimeout(toastTimer);

        $("toast").textContent = text;

        toastTimer = setTimeout(() => {
            $("toast").textContent = "";
        }, 4200);
    }

    /* ================= DISCOVER LOOKUP ================= */

    const categories = [
        "Street",
        "Portraits",
        "Architecture",
        "Fashion",
        "Nature",
        "Documentary"
    ];

    const discoveryOrder = [
        "oluwafemi",
        "ella",
        "james",
        "nina",
        "amara",
        "david"
    ];

    const discoveryPhotos = imageGroups.flatMap(
        (group, category) => {
            return group.map((source, index) => ({
                id: `photo-${category}-${index}`,
                title:
                    `${categories[category]} · ${titles[index]}`,
                image: image(source),
                creator: discoveryOrder[category]
            }));
        }
    );

    /* ================= RESOURCE LOOKUP ================= */

    const resourceCatalog = {
        "golden-hour-kit": {
            title: "Golden Hour Portraits",
            description:
                "Snapx portrait guide for phones and cameras.",
            href: "product.html?id=golden-hour-kit"
        },

        "golden-hour-checklist": {
            title: "Golden Hour Shooting Checklist",
            description:
                "Prepare for your next natural-light portrait.",
            href: "shop.html#resource=golden-hour-checklist"
        },

        "campaign-entry-checklist": {
            title: "Campaign Entry Checklist",
            description:
                "Review your photographs and process notes.",
            href: "shop.html#resource=campaign-entry-checklist"
        },

        "editing-breakdown": {
            title: "Editing Breakdown Template",
            description:
                "Explain the choices behind your edit.",
            href: "shop.html#resource=editing-breakdown"
        }
    };

    /* ================= READ EXISTING LIBRARY ================= */

    function collectLibrary() {
        const discovery = object(
            read(keys.discovery, {})
        );

        const rows = [];

        // Saved Discover photographs.
        const discoverSaves = [
            ...new Set(list(discovery.saves))
        ];

        discoverSaves.forEach(id => {
            const photo = discoveryPhotos.find(item => {
                return item.id === id;
            });

            rows.push({
                kind: "photos",
                source: "discovery",
                raw: id,

                title:
                    photo?.title ||
                    "Saved photo unavailable",

                image: photo?.image,
                creator: photo?.creator,

                description: photo
                    ? "Discover · Demo photograph"
                    : (
                        `Saved reference: ${id}. ` +
                        "Its preview is not stored in this library."
                    ),

                href: "index.html#discover"
            });
        });

        // Saved profile photographs.
        const profileSaves = [
            ...new Set(
                list(read(keys.profilePhotos, []))
            )
        ];

        profileSaves.forEach(id => {
            const separator = id.lastIndexOf(":");

            const creator = person(
                id.slice(0, separator)
            );

            const index = Number(
                id.slice(separator + 1)
            );

            const valid =
                separator > 0 &&
                Number.isInteger(index) &&
                index >= 0 &&
                creator?.gallery[index];

            rows.push({
                kind: "photos",
                source: "profile",
                raw: id,

                title: valid
                    ? creator.moments[index]
                    : "Saved photo unavailable",

                image: valid
                    ? image(creator.gallery[index])
                    : null,

                creator: valid
                    ? creator.id
                    : null,

                description: valid
                    ? `${creator.name} · Demo portfolio`
                    : (
                        `Saved reference: ${id}. ` +
                        "This photo is no longer in the demo catalogue."
                    ),

                href: creator
                    ? "profile.html?id=" + creator.id
                    : "community.html"
            });
        });

        // Following from Discover and Community.
        const followingIds = [
            ...new Set(
                [
                    ...list(discovery.follows),
                    ...list(read(keys.following, []))
                ].map(canonical)
            )
        ];

        followingIds.forEach(id => {
            const creator = person(id);

            rows.push({
                kind: "following",
                raw: id,

                title:
                    creator?.name ||
                    "Creator unavailable",

                creator: creator?.id,

                description: creator
                    ? `${creator.specialty} · ${creator.location}`
                    : (
                        "This saved creator is no longer " +
                        "in the demo catalogue."
                    ),

                href: creator
                    ? "profile.html?id=" + creator.id
                    : "community.html"
            });
        });

        // Saved Shop resources.
        const resourceIds = [
            ...new Set(
                list(read(keys.resources, []))
            )
        ];

        resourceIds.forEach(id => {
            const resource = resourceCatalog[id];

            rows.push({
                kind: "resources",
                raw: id,

                title:
                    resource?.title ||
                    "Saved resource unavailable",

                description:
                    resource?.description ||
                    "This resource is no longer in the current catalogue.",

                href: resource?.href || "shop.html"
            });
        });
     // Saved Culture photographs.
const cultureSaved = read(
    "snapx-culture-saved-v1",
    []
);

if (Array.isArray(cultureSaved)) {
    const seen = new Set();

    cultureSaved.forEach(photo => {
        if (
            !photo ||
            typeof photo.raw !== "string" ||
            seen.has(photo.raw)
        ) {
            return;
        }

        seen.add(photo.raw);

        rows.push({
            kind: "photos",
            source: "culture",
            raw: photo.raw,

            title: typeof photo.title === "string"
                ? photo.title
                : "Culture photo",

            description:
                typeof photo.description === "string"
                    ? photo.description
                    : "Saved from Culture",

            image:
                typeof photo.image === "string" &&
                /^https?:\/\//i.test(photo.image)
                    ? photo.image
                    : null,

            creator: null,

            href:
                "culture.html#photo=" +
                encodeURIComponent(photo.raw)
        });
    });
}
        return rows;
    }

    /* ================= REMOVE SAVES OR UNFOLLOW ================= */

    function removeItem(row) {
        let success = true;

        if (row.kind === "following") {
            const discovery = object(
                read(keys.discovery, {})
            );

            discovery.follows = list(
                discovery.follows
            ).filter(id => {
                return canonical(id) !== row.raw;
            });

            success = write(
                keys.discovery,
                discovery
            );

            const following = list(
                read(keys.following, [])
            ).filter(id => {
                return canonical(id) !== row.raw;
            });

            success =
                write(keys.following, following) &&
                success;

       } else if (row.source === "culture") {
    const saved = read(
        "snapx-culture-saved-v1",
        []
    );

    success = write(
        "snapx-culture-saved-v1",
        (Array.isArray(saved) ? saved : []).filter(photo => {
            return photo?.raw !== row.raw;
        })
    );

} else if (row.source === "discovery") {
            const discovery = object(
                read(keys.discovery, {})
            );

            discovery.saves = list(
                discovery.saves
            ).filter(id => {
                return id !== row.raw;
            });

            success = write(
                keys.discovery,
                discovery
            );

        } else {
            const key = row.kind === "resources"
                ? keys.resources
                : keys.profilePhotos;

            const remaining = list(
                read(key, [])
            ).filter(id => {
                return id !== row.raw;
            });

            success = write(key, remaining);
        }

        render();

        $("sectionTitle").focus();

        notify(
            success
                ? (
                    row.kind === "following"
                        ? "Photographer unfollowed."
                        : "Removed from your library."
                )
                : (
                    "Could not complete the update. " +
                    "Browser storage may be unavailable."
                )
        );
    }

    /* ================= PHOTO PREVIEW ================= */

    function showPhoto(row) {
        $("photoTitle").textContent = row.title;
        $("largePhoto").src = row.image;
        $("largePhoto").alt = row.title;

       $("photoNote").textContent = row.source === "culture"
    ? (
        row.description +
        ". Open the source page for the credited " +
        "photograph and full story."
    )
    : (
        row.description +
        ". Stock example; not a claimed original " +
        "by the demo creator."
    );

        $("photoCreator").href = row.creator
            ? "profile.html?id=" + row.creator
            : row.href;

        $("photoCreator").textContent = row.creator
            ? "View full profile ↗"
            : "View source page ↗";

        openDialog($("photoDialog"));
    }

    /* ================= LIBRARY CARDS ================= */

    function createCard(row) {
        const card = make(
            "article",
            "library-card"
        );

        if (row.image) {
            const open = button(
                "",
                () => showPhoto(row)
            );

            open.className = "library-photo-open";

            open.setAttribute(
                "aria-label",
                "Open " + row.title
            );

            const photo = make("img");

            photo.src = row.image;
            photo.alt = row.title;
            photo.loading = "lazy";

            open.append(photo);
            card.append(open);

        } else if (row.kind === "following") {
            const initials = person(row.raw)
                ? row.title
                    .split(" ")
                    .map(part => Array.from(part)[0])
                    .slice(0, 2)
                    .join("")
                : "?";

            card.append(
                make(
                    "div",
                    "library-initial",
                    initials
                )
            );

        } else if (row.kind === "resources") {
            const cover = make(
                "div",
                "library-resource-cover"
            );

            cover.append(
                make("span", "", "SNAPX RESOURCE"),
                make("strong", "", row.title)
            );

            card.append(cover);

        } else {
            card.append(
                make(
                    "div",
                    "library-unavailable",
                    "Preview unavailable"
                )
            );
        }

        const body = make(
            "div",
            "library-card-body"
        );

        body.append(
            make("h3", "", row.title),
            make("p", "", row.description)
        );

        const actions = make(
            "div",
            "card-actions"
        );

        const destination =
            row.kind === "photos" && row.creator
                ? "profile.html?id=" + row.creator
                : row.href;

        const actionLabel = row.kind === "following"
            ? "View profile ↗"
            : row.kind === "resources"
                ? "Open resource ↗"
                : "View source ↗";

        actions.append(
            link(actionLabel, destination),

            button(
                row.kind === "following"
                    ? "Unfollow"
                    : "Remove",

                () => {
                    if (activeTab === "collections") {
                        removeFromCollection(row);
                    } else {
                        removeItem(row);
                    }
                }
            )
        );

        if (row.kind === "photos") {
            actions.append(
                button(
                    "Add to collections",
                    () => openCollectionPicker(row)
                )
            );
        }

        body.append(actions);
        card.append(body);

        return card;
    }

    /* ================= EMPTY STATES ================= */

    const emptyStates = {
        photos: {
            title: "Your next inspiration starts here.",

            text:
                "Save photographs in Discover or on a " +
                "photographer’s profile. They will appear here.",

            href: "index.html#discover",
            action: "Explore photography ↗"
        },

        following: {
            title: "Find your creative circle.",

            text:
                "Follow photographers in Discover, Community, " +
                "or their profile pages.",

            href: "community.html",
            action: "Meet photographers ↗"
        },

        resources: {
            title: "Build your learning collection.",

            text:
                "Save guides and kits from the Snapx shop " +
                "to find them here.",

            href: "shop.html",
            action: "Explore resources ↗"
        }
    };

    /* ================= EXISTING LIBRARY RENDERER ================= */

    function renderBase() {
        const rows = collectLibrary();

        const query = $("librarySearch").value
            .trim()
            .toLowerCase();

        [
            "photos",
            "following",
            "resources"
        ].forEach(kind => {
            $(kind + "Count").textContent = rows.filter(row => {
                return row.kind === kind;
            }).length;
        });

        const matches = rows.filter(row => {
            const searchableText = (
                row.title + " " + row.description
            ).toLowerCase();

            return (
                row.kind === activeTab &&
                searchableText.includes(query)
            );
        });

        $("libraryGrid").replaceChildren(
            ...matches.map(createCard)
        );

        $("sectionTitle").textContent = {
            photos: "Saved photos",
            following: "Following",
            resources: "Saved resources"
        }[activeTab];

        $("resultStatus").textContent =
            matches.length +
            " " +
            (matches.length === 1 ? "item" : "items") +
            (query ? " matching your search" : "");

        updateTabButtons();

        const empty = emptyStates[activeTab];

        $("emptyState").hidden = matches.length > 0;

        $("emptyTitle").textContent = query
            ? "No matches found."
            : empty.title;

        $("emptyText").textContent = query
            ? "Try another name, photo title, or resource."
            : empty.text;

        $("emptyLink").href = empty.href;
        $("emptyLink").textContent = empty.action;

        $("clearSearch").hidden = !query;
        $("storageWarning").hidden = storageOK;
    }

    function updateTabButtons() {
        document.querySelectorAll(
            "[data-tab]"
        ).forEach(tab => {
            tab.setAttribute(
                "aria-pressed",
                String(tab.dataset.tab === activeTab)
            );
        });
    }

    /* ================= COLLECTION STORAGE ================= */

    function photoKey(row) {
        return row.source + ":" + row.raw;
    }

    function readCollections() {
        const stored = read(
            keys.collections,
            []
        );

        if (!Array.isArray(stored)) return [];

        const ids = new Set();

        return stored
            .filter(item => {
                if (
                    !item ||
                    typeof item.id !== "string" ||
                    typeof item.name !== "string" ||
                    ids.has(item.id)
                ) {
                    return false;
                }

                ids.add(item.id);

                return true;
            })
            .map(item => ({
                id: item.id,
                name: item.name.slice(0, 60),

                photos: (
                    Array.isArray(item.photos)
                        ? item.photos
                        : []
                )
                    .filter(photo => {
                        return (
                            photo &&
                            typeof photo.raw === "string" &&
                            ["discovery", "profile", "culture"].includes(
                                photo.source
                            )
                        );
                    })
                    .map(photo => {
                        const creator = person(
                            photo.creator
                        );

                        return {
                            kind: "photos",
                            source: photo.source,
                            raw: photo.raw,

                            title:
                                typeof photo.title === "string"
                                    ? photo.title
                                    : "Saved photo",

                            description:
                                typeof photo.description === "string"
                                    ? photo.description
                                    : "Collection photograph",

                            image:
                                typeof photo.image === "string" &&
                                /^https?:\/\//i.test(photo.image)
                                    ? photo.image
                                    : null,

                            creator:
                                creator?.id || null,

                           href: photo.source === "culture"
    ? "culture.html#photo=" + encodeURIComponent(photo.raw)
    : creator
        ? "profile.html?id=" + creator.id
        : "index.html#discover"
                        };
                    })
            }));
    }

    function commitCollections(collections) {
        const success = write(
            keys.collections,
            collections
        );

        if (!success) {
            $("storageWarning").hidden = false;

            notify(
                "Could not save collections. Browser storage " +
                "may be full or unavailable."
            );

            return false;
        }

        return true;
    }

    /* ================= CREATE OR RENAME COLLECTION ================= */

    function openCollectionEditor(
        id = null,
        fromPicker = false
    ) {
        editingCollection = id;
        returnToPicker = fromPicker;

        const existing = readCollections().find(item => {
            return item.id === id;
        });

        $("collectionEditorTitle").textContent = id
            ? "Rename collection"
            : "New collection";

        $("collectionName").value =
            existing?.name || "";

        $("collectionNameError").textContent = "";

        openDialog($("collectionEditor"));

        $("collectionName").focus();
    }

    $("collectionNameForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            const name = $("collectionName").value.trim();
            const collections = readCollections();

            if (!name) {
                $("collectionNameError").textContent =
                    "Enter a collection name.";

                return;
            }

            const duplicate = collections.some(item => {
                return (
                    item.id !== editingCollection &&
                    item.name.toLocaleLowerCase() ===
                        name.toLocaleLowerCase()
                );
            });

            if (duplicate) {
                $("collectionNameError").textContent =
                    "You already have a collection with that name.";

                return;
            }

            if (editingCollection) {
                const item = collections.find(item => {
                    return item.id === editingCollection;
                });

                if (!item) {
                    $("collectionNameError").textContent =
                        "This collection no longer exists.";

                    return;
                }

                item.name = name;

            } else {
                const id =
                    globalThis.crypto?.randomUUID?.() ||
                    (
                        "collection-" +
                        Date.now() +
                        "-" +
                        Math.random().toString(36).slice(2)
                    );

                collections.push({
                    id,
                    name,
                    photos: []
                });
            }

            if (!commitCollections(collections)) return;

            const reopen = returnToPicker;
            const renamed = Boolean(editingCollection);

            returnToPicker = false;

            $("collectionEditor").close();

            render();

            notify(
                renamed
                    ? "Collection renamed."
                    : "Collection created."
            );

            if (reopen && pickerPhoto) {
                openCollectionPicker(pickerPhoto);
            }
        }
    );

    /* ================= PHOTO COLLECTION MEMBERSHIP ================= */

    function openCollectionPicker(row) {
        pickerPhoto = row;

        const collections = readCollections();

        $("collectionPhotoName").textContent = row.title;

        $("collectionChoices").replaceChildren();

        collections.forEach(item => {
            const label = make(
                "label",
                "collection-choice"
            );

            const checkbox = make("input");

            checkbox.type = "checkbox";
            checkbox.value = item.id;

            checkbox.checked = item.photos.some(photo => {
                return photoKey(photo) === photoKey(row);
            });

            label.append(
                checkbox,
                make("span", "", item.name)
            );

            $("collectionChoices").append(label);
        });

        if (!collections.length) {
            $("collectionChoices").append(
                make(
                    "p",
                    "",
                    "Create your first collection to organise this photo."
                )
            );
        }

        $("saveMembership").disabled =
            !collections.length;

        openDialog($("collectionPicker"));
    }

    $("createFromPicker").addEventListener(
        "click",
        () => {
            $("collectionPicker").close();

            openCollectionEditor(null, true);
        }
    );

    $("collectionPickerForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            if (!pickerPhoto) return;

            const collections = readCollections();

            const displayed = [
                ...$("collectionChoices").querySelectorAll(
                    "input"
                )
            ];

            const knownIds = new Set(
                displayed.map(input => input.value)
            );

            const checked = new Set(
                displayed
                    .filter(input => input.checked)
                    .map(input => input.value)
            );

            collections.forEach(item => {
                if (!knownIds.has(item.id)) return;

                item.photos = item.photos.filter(photo => {
                    return (
                        photoKey(photo) !==
                        photoKey(pickerPhoto)
                    );
                });

                if (checked.has(item.id)) {
                    item.photos.push({
                        ...pickerPhoto
                    });
                }
            });

            if (!commitCollections(collections)) return;

            $("collectionPicker").close();

            render();

            notify("Photo collections updated.");
        }
    );

    /* ================= REMOVE FROM ONE COLLECTION ================= */

    function removeFromCollection(row) {
        const collections = readCollections();

        const item = collections.find(item => {
            return item.id === selectedCollection;
        });

        if (!item) return;

        item.photos = item.photos.filter(photo => {
            return photoKey(photo) !== photoKey(row);
        });

        if (!commitCollections(collections)) return;

        render();

        $("sectionTitle").focus();

        notify(
            "Removed from this collection. " +
            "Your saved photo is unchanged."
        );
    }

    /* ================= DELETE COLLECTION ================= */

    function deleteCollection(id) {
        const collections = readCollections();

        const item = collections.find(item => {
            return item.id === id;
        });

        if (!item) return;

        const confirmed = window.confirm(
            'Delete “' +
            item.name +
            '”? Your saved photos and other collections will stay.'
        );

        if (!confirmed) return;

        const remaining = collections.filter(item => {
            return item.id !== id;
        });

        if (!commitCollections(remaining)) return;

        if (selectedCollection === id) {
            selectedCollection = null;
        }

        render();

        $("sectionTitle").focus();

        notify(
            "Collection deleted. Your saved photos are unchanged."
        );
    }

    /* ================= COLLECTION TOOLBAR ================= */

    const collectionToolbar = make(
        "div",
        "collection-toolbar"
    );

    $("libraryGrid").before(collectionToolbar);

    function clearSearchValues() {
        $("librarySearch").value = "";
        $("headerSearch").value = "";
    }

    /* ================= COLLECTION CARDS ================= */

    function collectionCard(item) {
        const card = make(
            "article",
            "library-card"
        );

        const cover = make(
            "div",
            "collection-cover"
        );

        const firstPhoto = item.photos.find(photo => {
            return photo.image;
        });

        if (firstPhoto) {
            const img = make("img");

            img.src = firstPhoto.image;
            img.alt = "";
            img.loading = "lazy";

            cover.append(img);

        } else {
            cover.textContent = "✧";
        }

        const body = make(
            "div",
            "library-card-body"
        );

        body.append(
            make("h3", "", item.name),

            make(
                "p",
                "",
                item.photos.length +
                (
                    item.photos.length === 1
                        ? " saved photo reference"
                        : " saved photo references"
                )
            )
        );

        const actions = make(
            "div",
            "card-actions"
        );

        actions.append(
            button("Open collection ↗", () => {
                selectedCollection = item.id;

                clearSearchValues();
                render();

                $("sectionTitle").focus();
            }),

            button("Rename", () => {
                openCollectionEditor(item.id);
            }),

            button("Delete", () => {
                deleteCollection(item.id);
            })
        );

        body.append(actions);
        card.append(cover, body);

        return card;
    }

    /* ================= MAIN RENDERER ================= */

    function render() {
        const collections = readCollections();

        $("collectionsCount").textContent =
            collections.length;

        collectionToolbar.replaceChildren();

        collectionToolbar.hidden =
            !["photos", "collections"].includes(activeTab);

        if (activeTab === "photos") {
            collectionToolbar.append(
                button("New collection +", () => {
                    openCollectionEditor();
                })
            );
        }

        if (activeTab !== "collections") {
            renderBase();
            return;
        }

        const rows = collectLibrary();

        [
            "photos",
            "following",
            "resources"
        ].forEach(kind => {
            $(kind + "Count").textContent = rows.filter(row => {
                return row.kind === kind;
            }).length;
        });

        updateTabButtons();

        const query = $("librarySearch").value
            .trim()
            .toLowerCase();

        const current = collections.find(item => {
            return item.id === selectedCollection;
        });

        if (!current) {
            selectedCollection = null;
        }

        collectionToolbar.append(
            button("New collection +", () => {
                openCollectionEditor();
            })
        );

        let matches;

        if (current) {
            collectionToolbar.prepend(
                button("← All collections", () => {
                    selectedCollection = null;

                    clearSearchValues();
                    render();
                })
            );

            collectionToolbar.append(
                button("Rename", () => {
                    openCollectionEditor(current.id);
                }),

                button("Delete collection", () => {
                    deleteCollection(current.id);
                })
            );

            matches = current.photos.filter(row => {
                const text = (
                    row.title + " " + row.description
                ).toLowerCase();

                return text.includes(query);
            });

            $("sectionTitle").textContent =
                current.name;

            $("libraryGrid").replaceChildren(
                ...matches.map(createCard)
            );

        } else {
            matches = collections.filter(item => {
                return item.name
                    .toLowerCase()
                    .includes(query);
            });

            $("sectionTitle").textContent =
                "Your collections";

            $("libraryGrid").replaceChildren(
                ...matches.map(collectionCard)
            );
        }

        collectionToolbar.append(
            make(
                "p",
                "",
                "Collections are private to this browser. " +
                "Removing a photo from Saved Photos does not " +
                "remove its collection reference."
            )
        );

        $("resultStatus").textContent =
            matches.length +
            (
                current
                    ? (
                        matches.length === 1
                            ? " photo"
                            : " photos"
                    )
                    : (
                        matches.length === 1
                            ? " collection"
                            : " collections"
                    )
            );

        $("emptyState").hidden = matches.length > 0;

        $("emptyTitle").textContent = query
            ? "No matches found."
            : current
                ? "Give this collection a starting point."
                : "Make room for your ideas.";

        $("emptyText").textContent = query
            ? "Try another search."
            : (
                "Open Saved photos, choose Add to collections, " +
                "and select where each photo belongs."
            );

        $("emptyLink").href = "library.html";

        $("emptyLink").textContent =
            "Go to Saved photos ↗";

        $("clearSearch").hidden = !query;
        $("storageWarning").hidden = storageOK;
    }

    /* ================= TABS ================= */

    document.querySelectorAll(
        "[data-tab]"
    ).forEach(tab => {
        tab.addEventListener("click", () => {
            activeTab = tab.dataset.tab;
            render();
        });
    });

    /* ================= SEARCH ================= */

    function search(value) {
        $("librarySearch").value = value;
        $("headerSearch").value = value;

        render();
    }

    $("librarySearch").addEventListener(
        "input",
        event => {
            search(event.target.value);
        }
    );

    $("headerSearch").addEventListener(
        "input",
        event => {
            search(event.target.value);
        }
    );

    $("clearSearch").addEventListener(
        "click",
        () => {
            search("");

            $("librarySearch").focus();
        }
    );

    function setSearch(open) {
        $("searchPanel").hidden = !open;

        $("searchButton").setAttribute(
            "aria-expanded",
            String(open)
        );

        $("searchButton").setAttribute(
            "aria-label",
            open ? "Close search" : "Open search"
        );

        if (open) {
            $("headerSearch").focus();
        }
    }

    $("searchButton").addEventListener(
        "click",
        () => {
            setSearch($("searchPanel").hidden);
        }
    );

    $("closeSearch").addEventListener(
        "click",
        () => {
            setSearch(false);

            $("searchButton").focus();
        }
    );

    $("searchForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            search($("headerSearch").value);

            setSearch(false);

            $("librarySearch").focus();
        }
    );

    document.querySelector(
        ".site-header"
    ).addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setSearch(false);

            $("searchButton").focus();
        }
    });

    document.addEventListener(
        "click",
        event => {
            if (!event.target.closest(".site-header")) {
                setSearch(false);
            }
        }
    );

    /* ================= DIALOG MANAGEMENT ================= */

    function openDialog(dialog) {
        if (dialog.open) return;

        dialog.returnFocus = document.activeElement;

        if (dialogLocks++ === 0) {
            previousOverflow =
                document.body.style.overflow;

            document.body.style.overflow = "hidden";
        }

        dialog.showModal();
    }

    document.querySelectorAll(
        "dialog"
    ).forEach(dialog => {
        dialog.addEventListener("close", () => {
            dialogLocks = Math.max(
                0,
                dialogLocks - 1
            );

            if (!dialogLocks) {
                document.body.style.overflow =
                    previousOverflow;
            }

            if (dialog.returnFocus?.isConnected) {
                dialog.returnFocus.focus();
            }

            if (dialog.id === "navigationDrawer") {
                $("menuButton").setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });

        dialog.addEventListener("click", event => {
            if (event.target !== dialog) return;

            const bounds =
                dialog.getBoundingClientRect();

            const outside =
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom;

            if (outside) {
                dialog.close();
            }
        });
    });

    document.querySelectorAll(
        "[data-close]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            $(button.dataset.close).close();
        });
    });

    /* ================= LEFT DRAWER ================= */

    $("menuButton").addEventListener(
        "click",
        () => {
            setSearch(false);

            openDialog(
                $("navigationDrawer")
            );

            $("menuButton").setAttribute(
                "aria-expanded",
                "true"
            );
        }
    );

    /* ================= LOCAL PROFILE ================= */

    function updateAvatar() {
        const discovery = object(
            read(keys.discovery, {})
        );

        const name =
            object(read(keys.account, {})).name ||
            discovery.profile?.name ||
            "";

        accountName = typeof name === "string"
            ? name.trim()
            : "";

        $("profileButton").textContent = accountName
            ? Array.from(accountName)[0].toLocaleUpperCase()
            : "?";

        $("profileButton").setAttribute(
            "aria-label",
            accountName
                ? "Edit demo profile for " + accountName
                : "Open demo profile"
        );
    }

    $("profileButton").addEventListener(
        "click",
        () => {
            setSearch(false);

            $("displayName").value = accountName;

            openDialog(
                $("accountDialog")
            );
        }
    );

    $("accountForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();

            const name = $("displayName").value.trim();

            if (!name) return;

            let success = write(
                keys.account,
                { name }
            );

            [
                keys.discovery,
                "snapx-campaign-demo-v1"
            ].forEach(key => {
                const data = object(
                    read(key, {})
                );

                data.profile = { name };

                success =
                    write(key, data) &&
                    success;
            });

            updateAvatar();
            render();

            $("accountDialog").close();

            notify(
                success
                    ? "Display name saved in this browser."
                    : "Could not save the display name completely."
            );
        }
    );

    /* ================= REFRESH WHEN RETURNING ================= */

    window.addEventListener(
        "storage",
        () => {
            updateAvatar();
            render();
        }
    );

    window.addEventListener(
        "pageshow",
        () => {
            updateAvatar();
            render();
        }
    );

    /* ================= INITIALISE ================= */

    $("sectionTitle").tabIndex = -1;

    updateAvatar();
    render();
})();