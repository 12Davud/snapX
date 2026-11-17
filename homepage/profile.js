(() => {
    "use strict";

    /* ================= DEMO PHOTOGRAPHERS ================= */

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

    // Names and biographies are fictional.
    // Stock photographs are demonstration images.
    const photographers = [
        {
            id: "Oluwafemi",
            name: "Oluwafemi David",
            handle: "Oluwafemi.frames",
            location: "Lagos, Nigeria",
            specialty: "Street",
            device: "Camera photography",

            bio:
                "Finding human stories in busy streets " +
                "and everyday moments.",

            experience: "5 years exploring street photography",
            equipment: "Mirrorless camera · 35mm lens",
            availability: "Open to creative collaborations",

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
            device: "Camera photography",

            bio:
                "Exploring expression, identity, and the beauty " +
                "of natural light.",

            experience: "4 years working with natural light",
            equipment: "DSLR camera · 85mm lens",
            availability: "Available for portrait sessions",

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
            device: "Camera photography",

            bio:
                "A love for clean lines, unexpected angles, " +
                "and thoughtful spaces.",

            experience: "6 years photographing built spaces",
            equipment: "Mirrorless camera · Wide-angle lens",
            availability: "Open to architecture projects",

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
                            "Keep the camera level when you want straight " +
                            "verticals. Tilt deliberately when perspective " +
                            "distortion supports the photograph."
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
            device: "Camera photography",

            bio:
                "Following quiet trails and collecting " +
                "moments in the wild.",

            experience: "5 years exploring landscapes",
            equipment: "Weather-sealed camera · Tripod",
            availability: "Open to outdoor collaborations",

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
            device: "Camera photography",

            bio:
                "Colour, movement, and personal style " +
                "through an editorial lens.",

            experience: "4 years creating editorial stories",
            equipment: "Mirrorless camera · 50mm lens",
            availability: "Available for fashion collaborations",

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
                    "A sample guide to turning a simple creative " +
                    "idea into a coordinated fashion session.",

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
            device: "Camera photography",

            bio:
                "Looking closer at places, shared experiences, " +
                "and daily life.",

            experience: "7 years documenting everyday life",
            equipment: "Compact camera · 35mm lens",
            availability: "Open to documentary projects",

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
                            "Include context, people, actions, and details " +
                            "so the story has more than one perspective."
                    },
                    {
                        title: "Edit with care",
                        text:
                            "Choose photographs that work together. Keep " +
                            "captions accurate and respect your subjects."
                    }
                ]
            }
        }
    ];

    /* ================= HELPERS ================= */

    const $ = id => document.getElementById(id);

    const followingKey = "snapx-community-following";
    const savedKey = "snapx-profile-saved-photos-v1";
    const accountKey = "snapx-shared-profile";

    function read(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    }

    function store(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch {
            return false;
        }
    }

    function readArray(key) {
        const value = read(key, []);

        return Array.isArray(value)
            ? value.filter(item => typeof item === "string")
            : [];
    }

    function element(tag, className, text) {
        const item = document.createElement(tag);

        if (className) {
            item.className = className;
        }

        if (text !== undefined) {
            item.textContent = text;
        }

        return item;
    }

    function imageUrl(source, width = 1000) {
        if (/^https?:\/\//i.test(source)) {
            return source;
        }

        return (
            `https://images.unsplash.com/${source}` +
            `?auto=format&fit=crop&w=${width}&q=80`
        );
    }

    let toastTimer;

    function notify(message) {
        clearTimeout(toastTimer);

        $("toast").textContent = message;

        toastTimer = setTimeout(() => {
            $("toast").textContent = "";
        }, 4200);
    }

    /* ================= DIALOG MANAGEMENT ================= */

    let openDialogCount = 0;
    let previousOverflow = "";

    function openDialog(dialog) {
        if (dialog.open) return;

        dialog.returnFocus = document.activeElement;

        if (openDialogCount === 0) {
            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
        }

        openDialogCount++;
        dialog.showModal();
    }

    document.querySelectorAll("dialog").forEach(dialog => {
        dialog.addEventListener("close", () => {
            openDialogCount = Math.max(0, openDialogCount - 1);

            if (openDialogCount === 0) {
                document.body.style.overflow = previousOverflow;
            }

            if (dialog.id === "navigationDrawer") {
                $("menuButton").setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

            if (dialog.returnFocus?.isConnected) {
                dialog.returnFocus.focus();
            }
        });

        dialog.addEventListener("click", event => {
            if (event.target !== dialog) return;

            const bounds = dialog.getBoundingClientRect();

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

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            $(button.dataset.close).close();
        });
    });

    /* ================= HEADER SEARCH ================= */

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
            $("profileSearch").focus();
        }
    }

    $("searchButton").addEventListener("click", () => {
        setSearch($("searchPanel").hidden);
    });

    $("closeSearch").addEventListener("click", () => {
        setSearch(false);
        $("searchButton").focus();
    });

    document.querySelector(".site-header").addEventListener(
        "keydown",
        event => {
            if (event.key === "Escape") {
                setSearch(false);
                $("searchButton").focus();
            }
        }
    );

    document.addEventListener("click", event => {
        if (!event.target.closest(".site-header")) {
            setSearch(false);
        }
    });

    /* ================= LEFT NAVIGATION ================= */

    $("menuButton").addEventListener("click", () => {
        setSearch(false);

        openDialog($("navigationDrawer"));

        $("menuButton").setAttribute(
            "aria-expanded",
            "true"
        );
    });

    /* ================= LOCAL DISPLAY NAME ================= */

    let displayName = "";

    function updateAccount(name) {
        displayName = typeof name === "string"
            ? name.trim()
            : "";

        $("profileButton").textContent = displayName
            ? Array.from(displayName)[0].toLocaleUpperCase()
            : "?";

        $("profileButton").setAttribute(
            "aria-label",
            displayName
                ? `Edit demo profile for ${displayName}`
                : "Open demo profile"
        );
    }

    updateAccount(read(accountKey, {})?.name);

    $("profileButton").addEventListener("click", () => {
        setSearch(false);

        $("displayName").value = displayName;

        openDialog($("accountDialog"));
    });

    $("accountForm").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("displayName").value.trim();

        if (!name) return;

        const stored = store(accountKey, { name });

        updateAccount(name);

        $("accountDialog").close();

        notify(
            stored
                ? "Display name saved in this browser."
                : "Display name updated for this visit only."
        );
    });

    /* ================= FIND PHOTOGRAPHER ================= */

    const requestedId = new URLSearchParams(
        location.search
    ).get("id") || "Oluwafemi";

    const photographer = photographers.find(person => {
        return person.id === requestedId;
    });

    if (!photographer) {
        $("missingProfile").hidden = false;
        $("profileContent").hidden = true;

        $("profileSearch").disabled = true;

        $("searchStatus").textContent =
            "Choose a valid photographer to search their work.";

        $("searchForm").addEventListener("submit", event => {
            event.preventDefault();
        });

        document.title = "Photographer not found | snapX";

        return;
    }

    /* ================= PROFILE DETAILS ================= */

    document.title = `${photographer.name} | snapX`;

    $("breadcrumbName").textContent = photographer.name;
    $("photographerName").textContent = photographer.name;

    $("photographerAvatar").textContent = photographer.name
        .split(/\s+/)
        .slice(0, 2)
        .map(part => Array.from(part)[0])
        .join("");

    $("photographerSpecialty").textContent =
        `${photographer.specialty.toUpperCase()} / DEMO CREATOR`;

    $("photographerHandle").textContent =
        `${photographer.handle} · ${photographer.location}`;

    $("photographerBio").textContent = photographer.bio;

    $("photographerEquipment").textContent =
        photographer.equipment;

    $("photographerExperience").textContent =
        photographer.experience;

    $("photographerAvailability").textContent =
        photographer.availability;

    [
        photographer.specialty,
        photographer.device
    ].forEach(tag => {
        $("profileTags").append(element("span", "", tag));
    });

    photographers.forEach(person => {
        const option = element("option", "", person.name);

        option.value = person.id;
        option.selected = person.id === photographer.id;

        $("creatorSelect").append(option);
    });

    $("creatorSelect").addEventListener("change", event => {
        location.href =
            "profile.html?id=" +
            encodeURIComponent(event.target.value);
    });

    /* ================= FOLLOWING ================= */

    let following = readArray(followingKey);

    function updateFollowButton() {
        const active = following.includes(photographer.id);

        $("followButton").textContent = active
            ? "Following ✓"
            : "Follow +";

        $("followButton").setAttribute(
            "aria-pressed",
            String(active)
        );
    }

    $("followButton").addEventListener("click", () => {
        const alreadyFollowing = following.includes(
            photographer.id
        );

        following = alreadyFollowing
            ? following.filter(id => id !== photographer.id)
            : [...following, photographer.id];

        const stored = store(followingKey, following);

        updateFollowButton();

        notify(
            (
                alreadyFollowing
                    ? `Unfollowed ${photographer.name}.`
                    : `Following ${photographer.name}.`
            ) +
            (
                stored
                    ? " Saved in this browser."
                    : " For this visit only."
            )
        );
    });

    updateFollowButton();

    /* ================= PROFILE SECTIONS ================= */

    const sectionIds = [
        "photos",
        "manuals",
        "challenges",
        "resources"
    ];

    function selectSection(id) {
        sectionIds.forEach(sectionId => {
            $(sectionId).hidden = sectionId !== id;
        });

        document.querySelectorAll("[data-section]").forEach(
            button => {
                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.section === id)
                );
            }
        );
    }

    document.querySelectorAll("[data-section]").forEach(button => {
        button.addEventListener("click", () => {
            selectSection(button.dataset.section);
        });
    });

    /* ================= PHOTO SAVES ================= */

    let savedPhotos = readArray(savedKey);

    function updatePhotoSave(button, id) {
        const active = savedPhotos.includes(id);

        button.textContent = active ? "Saved ✓" : "Save +";

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

        button.setAttribute(
            "aria-label",
            `${active ? "Unsave" : "Save"} photo`
        );
    }

    function togglePhotoSave(button, id) {
        savedPhotos = savedPhotos.includes(id)
            ? savedPhotos.filter(savedId => savedId !== id)
            : [...savedPhotos, id];

        const stored = store(savedKey, savedPhotos);

        updatePhotoSave(button, id);

        notify(
            stored
                ? "Photo save updated in this browser."
                : "Photo save updated for this visit only."
        );
    }

    /* ================= PHOTO GALLERY ================= */

    photographer.gallery.forEach((source, index) => {
        const card = element("article", "photo-card");

        const openButton = element("button", "photo-open");

        openButton.type = "button";

        openButton.setAttribute(
            "aria-label",
            `Open ${photographer.moments[index]}`
        );

        const image = element("img");

        image.src = imageUrl(source, 850);

        image.alt =
            `Stock example: ${photographer.moments[index]}`;

        image.loading = "lazy";

        openButton.append(image);

        openButton.addEventListener("click", () => {
            showPhoto(index);
            openDialog($("photoDialog"));
        });

        const caption = element("div", "photo-caption");

        const heading = element(
            "h3",
            "",
            photographer.moments[index]
        );

        const saveButton = element("button", "photo-save");

        saveButton.type = "button";

        const photoId = `${photographer.id}:${index}`;

        saveButton.dataset.photoId = photoId;

        updatePhotoSave(saveButton, photoId);

        saveButton.addEventListener("click", () => {
            togglePhotoSave(saveButton, photoId);
        });

        caption.append(heading, saveButton);
        card.append(openButton, caption);

        $("photoGrid").append(card);
    });

    /* ================= PHOTO VIEWER ================= */

    let currentPhoto = 0;

    function showPhoto(index) {
        currentPhoto = (
            index + photographer.gallery.length
        ) % photographer.gallery.length;

        const title = photographer.moments[currentPhoto];

        $("photoDialogTitle").textContent = title;

        $("largePhoto").src = imageUrl(
            photographer.gallery[currentPhoto],
            1400
        );

        $("largePhoto").alt = `Stock example: ${title}`;

        $("photoDescription").textContent =
            `Example ${currentPhoto + 1} of ` +
            `${photographer.gallery.length}. ` +
            "Stock photograph used for this fictional portfolio; " +
            `it is not attributed to ${photographer.name}.`;
    }

    $("previousPhoto").addEventListener("click", () => {
        showPhoto(currentPhoto - 1);
    });

    $("nextPhoto").addEventListener("click", () => {
        showPhoto(currentPhoto + 1);
    });

    $("photoDialog").addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPhoto(currentPhoto - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showPhoto(currentPhoto + 1);
        }
    });

    /* ================= MANUAL ================= */

    $("manualTitle").textContent = photographer.manual.title;

    $("manualIntroduction").textContent =
        photographer.manual.introduction;

    $("manualDialogTitle").textContent =
        photographer.manual.title;

    $("manualBody").append(
        element(
            "p",
            "",
            photographer.manual.introduction
        )
    );

    photographer.manual.steps.forEach((step, index) => {
        const section = element("section", "manual-step");

        section.append(
            element("h3", "", `${index + 1}. ${step.title}`),
            element("p", "", step.text)
        );

        $("manualBody").append(section);
    });

    $("manualBody").append(
        element(
            "p",
            "",
            "Sample educational text for a fictional creator."
        )
    );

    $("readManual").addEventListener("click", () => {
        openDialog($("manualDialog"));
    });

    $("downloadManual").addEventListener("click", () => {
        const text = [
            photographer.manual.title,
            "Snapx sample educational guide",
            "",
            photographer.manual.introduction,
            "",
            ...photographer.manual.steps.map((step, index) => {
                return (
                    `${index + 1}. ${step.title}\n` +
                    step.text
                );
            }),
            "",
            "Fictional profile. No stock photographs are " +
            "included in this text download."
        ].join("\n\n");

        const blob = new Blob([text], {
            type: "text/plain;charset=utf-8"
        });

        const downloadUrl = URL.createObjectURL(blob);

        const link = element("a");

        link.href = downloadUrl;
        link.download = `snapx-${photographer.id}-guide.txt`;

        document.body.append(link);

        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(downloadUrl);
        }, 10000);

        notify("Guide download requested.");
    });

    /* ================= SEARCH CONTENT ================= */

    function searchContent() {
        const query = $("profileSearch").value
            .trim()
            .toLowerCase();

        let photoMatches = 0;

        document.querySelectorAll(".photo-card").forEach(
            (card, index) => {
                const searchableText = [
                    photographer.moments[index],
                    photographer.specialty
                ].join(" ").toLowerCase();

                const matches = searchableText.includes(query);

                card.hidden = !matches;

                if (matches) {
                    photoMatches++;
                }
            }
        );

        const manualText = [
            photographer.manual.title,
            photographer.manual.introduction,
            ...photographer.manual.steps.map(step => {
                return `${step.title} ${step.text}`;
            })
        ].join(" ").toLowerCase();

        const manualMatches = manualText.includes(query);

        $("manualCard").hidden = !manualMatches;
        $("manualEmpty").hidden = manualMatches;
        $("photoEmpty").hidden = photoMatches > 0;

        $("searchStatus").textContent = query
            ? (
                `${photoMatches} photos and ` +
                `${manualMatches ? 1 : 0} guides match.`
            )
            : "Search photo titles, photography style, or guide content.";

        return {
            photoMatches,
            manualMatches
        };
    }

    $("profileSearch").addEventListener(
        "input",
        searchContent
    );

    $("searchForm").addEventListener("submit", event => {
        event.preventDefault();

        const results = searchContent();

        const target = results.photoMatches
            ? "photos"
            : results.manualMatches
                ? "manuals"
                : "photos";

        selectSection(target);
        setSearch(false);

        const reducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        $(target).setAttribute("tabindex", "-1");

        $(target).scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start"
        });

        $(target).focus({
            preventScroll: true
        });
    });

    searchContent();

    /* ================= SHARE PROFILE ================= */

    $("shareButton").addEventListener("click", () => {
        const shareUrl = new URL(location.href);

        shareUrl.search = "";
        shareUrl.searchParams.set("id", photographer.id);
        shareUrl.hash = "";

        $("shareUrl").value = shareUrl.href;
        $("sharePanel").hidden = false;

        $("shareNote").textContent =
            location.protocol === "file:"
                ? (
                    "This is a local file link. Host the page " +
                    "on your website before sharing it."
                )
                : "Copy this link to share the demo profile.";

        $("shareUrl").focus();
    });

    $("copyLink").addEventListener("click", async () => {
        try {
            if (!navigator.clipboard) {
                throw new Error("Clipboard unavailable");
            }

            await navigator.clipboard.writeText(
                $("shareUrl").value
            );

            notify("Profile link copied.");
        } catch {
            $("shareUrl").focus();
            $("shareUrl").select();

            notify(
                "Select and copy the profile link " +
                "using your browser’s copy command."
            );
        }
    });

    /* ================= SYNC BROWSER TABS ================= */

    window.addEventListener("storage", event => {
        if (event.key === accountKey || event.key === null) {
            updateAccount(read(accountKey, {})?.name);
        }

        if (event.key === followingKey || event.key === null) {
            following = readArray(followingKey);
            updateFollowButton();
        }

        if (event.key === savedKey || event.key === null) {
            savedPhotos = readArray(savedKey);

            document.querySelectorAll("[data-photo-id]").forEach(
                button => {
                    updatePhotoSave(
                        button,
                        button.dataset.photoId
                    );
                }
            );
        }
    });
})();