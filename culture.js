(() => {
    "use strict";

    /* ================= CULTURAL PHOTOGRAPHS ================= */

    const photos = [
        {
            id: "lagos-street",
            photo: "36703363",
            category: "places",
            title: "The street is a shared space",
            photographer: "Ademola Adeola",
            location: "Lagos, Nigeria",
            slug: "street-scene-captured-in-lagos-nigeria",
            alt: "People and vehicles in a Lagos street scene",

            story:
                "People and vehicles share the frame in this Lagos " +
                "street photograph. The scene brings everyday movement " +
                "into view: a city experienced at street level, rather " +
                "than only through its skyline. It is a starting point " +
                "for looking at how public space is shared. The source " +
                "identifies Lagos; a particular neighbourhood or personal " +
                "account is not supplied."
        },
        {
            id: "lagos-coast",
            photo: "30493371",
            category: "places",
            title: "Another rhythm by the water",
            photographer: "Ben Iwara",
            location: "Lagos, Nigeria",
            slug: "beachfront-scene-in-lagos-with-surfers",
            alt: "A Lagos beachfront scene with surfers and the sea",

            story:
                "Ben Iwara’s coastal photograph brings the water into " +
                "a story about Lagos. Surfing and time beside the sea " +
                "offer a different perspective from the city’s street " +
                "scenes. Read alongside the street photograph, this " +
                "image creates a small contrast between movement through " +
                "the city and recreation along its shoreline. The source " +
                "does not identify the beach by name."
        },
        {
            id: "lagos-celebration",
            photo: "35415673",
            category: "traditions",
            title: "A celebration in public view",
            photographer: "Tolulope Ogunbiyi",
            location: "Lagos, Nigeria",
            slug: "traditional-festival-celebration-in-lagos",
            alt: "A Lagos festival crowd with people in traditional attire",

            story:
                "A crowd and traditional attire give this Lagos festival " +
                "photograph its sense of occasion. Clothing and gathering " +
                "are visible parts of the celebration, but they do not " +
                "tell us every participant’s story. The linked source " +
                "identifies a cultural festival in Lagos without naming " +
                "the event. Snapx leaves that detail open instead of " +
                "assigning a festival or community identity."
        },
        {
            id: "dutse-drums",
            photo: "36866593",
            category: "traditions",
            title: "Rhythm at the gathering",
            photographer: "Rabi'u Ibrahim",
            location: "Dutse, Jigawa, Nigeria",
            slug: "festive-african-drum-celebration-in-dutse-nigeria",
            alt:
                "Drummers in traditional attire at an outdoor " +
                "celebration in Dutse",

            story:
                "Rabi'u Ibrahim’s photograph places drummers within an " +
                "outdoor celebration in Dutse. A still image cannot carry " +
                "the sound, yet the instruments and gathering invite " +
                "attention to performance as part of the occasion. " +
                "The source confirms the location and festive scene. " +
                "It does not establish a specific ceremony, so this " +
                "caption does not name one."
        },
        {
            id: "katsina-embroidery",
            photo: "40785946",
            category: "craft",
            title: "A closer look at the making",
            photographer: "Finalchoice",
            location: "Katsina, Nigeria",
            slug: "traditional-embroiderer-crafting-fabric-in-katsina",
            alt: "An embroiderer working on fabric in Katsina",
            series: true,

            story:
                "An embroiderer working on fabric in Katsina shifts " +
                "attention from the finished garment to the work of " +
                "making it. This image belongs in a story about skill " +
                "as well as style: the maker’s activity is the subject. " +
                "Paired editorially with the Kano dyeing photograph, " +
                "it offers two separate views of textile work. The " +
                "photographs are not presented as one workshop or " +
                "production sequence."
        },
        {
            id: "kano-dyeing",
            photo: "40768949",
            category: "craft",
            title: "Colour begins with work",
            photographer: "rabiu kabir",
            location: "Kano, Nigeria",
            slug: "traditional-dyeing-process-in-kano-nigeria",
            alt: "A man working at a textile dyeing pit in Kano",
            series: true,

            story:
                "This photograph documents a man working at a dyeing " +
                "pit in Kano. It directs attention to a stage of textile " +
                "making that is less visible when cloth is worn or " +
                "displayed. The linked source identifies the city and " +
                "activity, but not a particular workshop. Alongside the " +
                "Katsina embroidery image, it forms a curated story " +
                "about making, across two places and two photographers."
        },
        {
            id: "jos-cooking",
            photo: "36707710",
            category: "food",
            title: "Before the meal is served",
            photographer: "Jagaba Denis",
            location: "Jos, Plateau, Nigeria",
            slug: "traditional-african-cooking-scene-in-jos-nigeria",
            alt: "Women preparing jollof rice over an open fire in Jos",
            series: true,

            story:
                "Jagaba Denis’s photograph shows women preparing jollof " +
                "rice over an open fire in Jos. Here the food story " +
                "begins with preparation and the people doing the work, " +
                "rather than the plated meal. It invites a closer look " +
                "at gathering around cooking. The source supports the " +
                "dish, activity, and location; this caption does not " +
                "invent the cooks’ names or the occasion."
        },
        {
            id: "abuja-table",
            photo: "37538487",
            category: "food",
            title: "A meal in the city",
            photographer: "Harrun Muhammad",
            location: "Abuja, FCT, Nigeria",
            slug: "jollof-rice-and-chicken-meal-in-abuja-cafe-setting",
            alt: "Jollof rice and chicken with drinks at an Abuja cafe",

            story:
                "Jollof rice, chicken, and drinks are pictured in an " +
                "Abuja café setting. The photograph brings a contemporary " +
                "dining space into this cultural selection. Placed beside " +
                "the Jos cooking image, it shows how a food story can " +
                "move between preparation and presentation without " +
                "claiming that the two scenes share a kitchen or occasion. " +
                "The location comes from the linked photo source."
        }
    ];

    /* ================= HELPERS ================= */

    const $ = id => document.getElementById(id);

    const categories = {
        all: "All stories",
        places: "Places & everyday life",
        traditions: "Celebrations & traditions",
        craft: "Style & craftsmanship",
        food: "Food & gathering",
        stories: "Photo stories"
    };

    const saveKey = "snapx-culture-saved-v1";

    let activeCategory = "all";
    let toastTimer;
    let dialogLocks = 0;
    let previousOverflow = "";
    let displayName = "";

    function read(key, fallback) {
        try {
            return JSON.parse(
                localStorage.getItem(key)
            ) ?? fallback;
        } catch {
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
            return false;
        }
    }

    function node(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function button(text, className, action) {
        const element = node(
            "button",
            className,
            text
        );

        element.type = "button";
        element.addEventListener("click", action);

        return element;
    }

    function sourceLink(text, href) {
        const link = node("a", "", text);

        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;
    }

    function notify(text) {
        clearTimeout(toastTimer);

        $("toast").textContent = text;

        toastTimer = setTimeout(() => {
            $("toast").textContent = "";
        }, 4500);
    }

    function source(photo) {
        return (
            "https://www.pexels.com/photo/" +
            photo.slug +
            "-" +
            photo.photo +
            "/"
        );
    }

    function imageUrl(photo, width = 1000) {
        return (
            "https://images.pexels.com/photos/" +
            photo.photo +
            "/pexels-photo-" +
            photo.photo +
            ".jpeg?auto=compress&cs=tinysrgb&w=" +
            width
        );
    }

    function photoImage(photo, width = 1000) {
        const image = node("img");

        image.src = imageUrl(photo, width);
        image.alt = photo.alt;
        image.loading = "lazy";

        image.addEventListener(
            "error",
            () => {
                image.hidden = true;

                image.after(
                    node(
                        "span",
                        "culture-load-error",
                        "Photo could not load. Use the credited " +
                        "source link to view it."
                    )
                );
            },
            { once: true }
        );

        return image;
    }

    /* ================= SAVED CULTURE PHOTOS ================= */

    function savedRows() {
        const saved = read(saveKey, []);

        return Array.isArray(saved)
            ? saved.filter(photo => {
                return (
                    photo &&
                    typeof photo.raw === "string"
                );
            })
            : [];
    }

    function updateSavedButtons() {
        const ids = new Set(
            savedRows().map(photo => photo.raw)
        );

        document.querySelectorAll(
            "[data-culture-save]"
        ).forEach(button => {
            const active = ids.has(
                button.dataset.cultureSave
            );

            button.textContent = active
                ? "Saved ✓"
                : "Save to My Library +";

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }

    function savePhoto(photo) {
        const saved = savedRows();

        const exists = saved.some(item => {
            return item.raw === photo.id;
        });

        const next = saved.filter(item => {
            return item.raw !== photo.id;
        });

        if (!exists) {
            next.push({
                kind: "photos",
                source: "culture",
                raw: photo.id,
                title: photo.title,

                description:
                    `${photo.photographer} · ` +
                    `${photo.location} · Culture`,

                image: imageUrl(photo),
                creator: null,

                href:
                    "culture.html#photo=" +
                    encodeURIComponent(photo.id),

                photographer: photo.photographer,
                location: photo.location,
                story: photo.story,
                sourceUrl: source(photo)
            });
        }

        if (!write(saveKey, next)) {
            notify(
                "Could not save this photo. Browser storage " +
                "may be full or unavailable."
            );

            return;
        }

        updateSavedButtons();

        notify(
            exists
                ? "Removed from saved Culture photos."
                : "Saved to My Library in this browser."
        );
    }

    function saveButton(photo) {
        const element = button(
            "Save to My Library +",
            "button outline",
            () => savePhoto(photo)
        );

        element.dataset.cultureSave = photo.id;

        return element;
    }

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

    /* ================= PHOTO METADATA ================= */

    function metadata(photo) {
        const paragraph = node(
            "p",
            "culture-meta"
        );

        paragraph.append(
            node(
                "span",
                "",
                photo.location + " · Photo: "
            ),

            sourceLink(
                photo.photographer + " / Pexels ↗",
                source(photo)
            )
        );

        return paragraph;
    }

    /* ================= GALLERY CARDS ================= */

    function createCard(photo) {
        const card = node(
            "article",
            "culture-card"
        );

        const open = button(
            "",
            "culture-photo",
            () => openStory(photo)
        );

        open.setAttribute(
            "aria-label",
            "Read " + photo.title
        );

        open.append(
            photoImage(photo, 850)
        );

        card.append(
            open,

            node(
                "p",
                "eyebrow",
                categories[photo.category].toUpperCase()
            ),

            node("h3", "", photo.title),

            metadata(photo),

            node(
                "p",
                "culture-context",
                photo.story.split(". ")[0] + "."
            )
        );

        const actions = node(
            "div",
            "culture-card-actions"
        );

        actions.append(
            button(
                "Read the story ↗",
                "button dark",
                () => openStory(photo)
            ),

            saveButton(photo)
        );

        card.append(actions);

        return card;
    }

    /* ================= FILTERS AND RENDERING ================= */

    function render() {
        const query = $("cultureSearch").value
            .trim()
            .toLowerCase();

        const matches = photos.filter(photo => {
            const matchesCategory =
                activeCategory === "all" ||
                (
                    activeCategory === "stories"
                        ? Boolean(photo.series)
                        : photo.category === activeCategory
                );

            const searchable = [
                photo.title,
                photo.photographer,
                photo.location,
                photo.story
            ].join(" ").toLowerCase();

            return (
                matchesCategory &&
                searchable.includes(query)
            );
        });

        $("cultureGrid").replaceChildren(
            ...matches.map(createCard)
        );

        $("cultureStatus").textContent =
            matches.length +
            " " +
            (matches.length === 1 ? "story" : "stories") +
            (
                query
                    ? " matching your search"
                    : " to explore"
            );

        $("cultureEmpty").hidden =
            matches.length > 0;

        document.querySelectorAll(
            "[data-category]"
        ).forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(
                    button.dataset.category === activeCategory
                )
            );
        });

        updateSavedButtons();
    }

    Object.entries(categories).forEach(
        ([id, title]) => {
            const filter = button(
                title,
                "",
                () => {
                    activeCategory = id;
                    render();
                }
            );

            filter.dataset.category = id;

            $("categoryFilters").append(filter);
        }
    );

    /* ================= INDIVIDUAL STORY ================= */

    function openStory(photo) {
        $("cultureDialogTitle").textContent =
            photo.title;

        $("cultureDialogBody").replaceChildren(
            photoImage(photo, 1400),

            metadata(photo),

            node(
                "p",
                "culture-story",
                photo.story
            ),

            node(
                "p",
                "culture-caption",
                "Context by Snapx, based on the linked source " +
                "description. Not a firsthand account by the photographer."
            )
        );

        const actions = node(
            "div",
            "culture-dialog-actions"
        );

        const credit = sourceLink(
            "Photographer & original photo ↗",
            source(photo)
        );

        credit.className = "button dark";

        actions.append(
            saveButton(photo),

            credit,

            button(
                "Share story ↗",
                "button outline",
                () => shareStory(photo)
            )
        );

        $("cultureDialogBody").append(actions);

        openDialog($("cultureDialog"));

        $("cultureDialog").scrollTop = 0;

        updateSavedButtons();
    }

    /* ================= FEATURED PHOTO STORY ================= */

    $("readFeature").addEventListener(
        "click",
        () => {
            $("cultureDialogTitle").textContent =
                "Made by hand: Kano + Katsina";

            $("cultureDialogBody").replaceChildren(
                node(
                    "p",
                    "culture-story",
                    "This editorial pairing connects two independent " +
                    "photographs of textile work. It is not a report " +
                    "from one workshop or a record of a single " +
                    "garment being made."
                )
            );

            [
                "kano-dyeing",
                "katsina-embroidery"
            ].forEach(id => {
                const photo = photos.find(photo => {
                    return photo.id === id;
                });

                const frame = node(
                    "section",
                    "feature-story-frame"
                );

                frame.append(
                    photoImage(photo, 1200),
                    node("h3", "", photo.title),
                    metadata(photo),
                    node("p", "culture-story", photo.story),
                    saveButton(photo)
                );

                $("cultureDialogBody").append(frame);
            });

            openDialog($("cultureDialog"));

            $("cultureDialog").scrollTop = 0;

            updateSavedButtons();
        }
    );

    /* ================= SHARE STORY ================= */

    function shareStory(photo) {
        const url = new URL(location.href);

        url.hash =
            "photo=" +
            encodeURIComponent(photo.id);

        let panel = $("cultureDialogBody").querySelector(
            ".culture-share"
        );

        if (!panel) {
            panel = node(
                "div",
                "culture-share"
            );

            const label = node(
                "label",
                "",
                "Story link"
            );

            label.htmlFor = "cultureShareUrl";

            const input = node("input");

            input.id = "cultureShareUrl";
            input.readOnly = true;

            panel.append(
                label,

                input,

                node(
                    "p",
                    "",
                    location.protocol === "file:"
                        ? (
                            "Host the page before sharing " +
                            "this local file link."
                        )
                        : "Copy the link to share this story."
                )
            );

            $("cultureDialogBody").append(panel);
        }

        const input = panel.querySelector("input");

        input.value = url.href;
        input.focus();
        input.select();

        if (navigator.clipboard) {
            navigator.clipboard.writeText(
                url.href
            ).then(() => {
                notify("Story link copied.");
            }).catch(() => {
                notify("Select and copy the story link.");
            });
        } else {
            notify("Select and copy the story link.");
        }
    }

    /* ================= CREDITED PHOTOGRAPHERS ================= */

    [
        "lagos-street",
        "dutse-drums",
        "jos-cooking"
    ].forEach(id => {
        const photo = photos.find(photo => {
            return photo.id === id;
        });

        const card = node(
            "article",
            "source-creator"
        );

        card.append(
            node("h3", "", photo.photographer),
            node("p", "", photo.location),

            sourceLink(
                "Explore credited work ↗",
                source(photo)
            )
        );

        $("sourceCreators").append(card);
    });

    /* ================= SEARCH ================= */

    function search(value) {
        $("cultureSearch").value = value;
        $("profileSearch").value = value;

        render();
    }

    $("cultureSearch").addEventListener(
        "input",
        event => {
            search(event.target.value);
        }
    );

    $("profileSearch").addEventListener(
        "input",
        event => {
            search(event.target.value);
        }
    );

    $("resetCulture").addEventListener(
        "click",
        () => {
            activeCategory = "all";
            search("");
        }
    );

    function setSearch(open) {
        $("searchPanel").hidden = !open;

        $("searchButton").setAttribute(
            "aria-expanded",
            String(open)
        );

        if (open) {
            $("profileSearch").focus();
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

            search($("profileSearch").value);

            setSearch(false);

            const reducedMotion = matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            $("cultureGallery").scrollIntoView({
                behavior: reducedMotion
                    ? "instant"
                    : "smooth",
                block: "start"
            });

            $("cultureSearch").focus({
                preventScroll: true
            });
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

    /* ================= LEFT NAVIGATION ================= */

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

    /* ================= LOCAL PROFILE INITIAL ================= */

    function updateAvatar() {
        const account = read(
            "snapx-shared-profile",
            {}
        );

        const discovery = read(
            "snapx-discovery-v1",
            {}
        );

        const name =
            account?.name ||
            discovery?.profile?.name ||
            "";

        displayName = typeof name === "string"
            ? name.trim()
            : "";

        $("profileButton").textContent = displayName
            ? Array.from(displayName)[0].toLocaleUpperCase()
            : "?";

        $("profileButton").setAttribute(
            "aria-label",
            displayName
                ? "Edit demo profile for " + displayName
                : "Open demo profile"
        );
    }

    $("profileButton").addEventListener(
        "click",
        () => {
            setSearch(false);

            $("displayName").value = displayName;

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

            const saved = write(
                "snapx-shared-profile",
                { name }
            );

            if (saved) {
                updateAvatar();

                $("accountDialog").close();

                notify(
                    "Display name saved in this browser."
                );
            } else {
                notify(
                    "Could not save your display name."
                );
            }
        }
    );

    /* ================= SHARED STORY LINKS ================= */

    function openDeepLink() {
        const id = new URLSearchParams(
            location.hash.slice(1)
        ).get("photo");

        if (!id) return;

        const photo = photos.find(photo => {
            return photo.id === id;
        });

        if (photo) {
            openStory(photo);
        } else {
            notify(
                "This cultural story is not available."
            );
        }
    }

    window.addEventListener(
        "hashchange",
        openDeepLink
    );

    window.addEventListener(
        "storage",
        () => {
            updateAvatar();
            updateSavedButtons();
        }
    );

    window.addEventListener(
        "pageshow",
        () => {
            updateAvatar();
            updateSavedButtons();
        }
    );

    /* ================= INITIALISE ================= */

    updateAvatar();
    render();
    openDeepLink();
})();