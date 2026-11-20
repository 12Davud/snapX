(() => {
    "use strict";

    /* ================= SHARED PHOTO CATALOGUE ================= */

    // All 20 photographs come from discover-culture.js.
    const photos = Array.isArray(window.snapxCultureCatalog)
        ? window.snapxCultureCatalog
        : [];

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
    const accountKey = "snapx-shared-profile";

    let activeCategory = "all";
    let toastTimer;
    let dialogLocks = 0;
    let previousOverflow = "";
    let displayName = "";

    /* ================= STORAGE ================= */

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

    /* ================= ELEMENT HELPERS ================= */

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

    /* ================= PHOTO URLS ================= */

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

    /* ================= SAVED PHOTOGRAPHS ================= */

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

    /* ================= PHOTOGRAPHER AND LOCATION ================= */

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
                (
                    categories[photo.category] ||
                    "Culture"
                ).toUpperCase()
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

    /* ================= FILTERING ================= */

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

    /* ================= INDIVIDUAL PHOTO STORY ================= */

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
            const featuredPhotos = [
                "kano-dyeing",
                "katsina-embroidery"
            ]
                .map(id => {
                    return photos.find(photo => {
                        return photo.id === id;
                    });
                })
                .filter(Boolean);

            if (!featuredPhotos.length) {
                notify(
                    "This photo story is temporarily unavailable."
                );

                return;
            }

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

            featuredPhotos.forEach(photo => {
                const frame = node(
                    "section",
                    "feature-story-frame"
                );

                frame.append(
                    photoImage(photo, 1200),

                    node("h3", "", photo.title),

                    metadata(photo),

                    node(
                        "p",
                        "culture-story",
                        photo.story
                    ),

                    saveButton(photo)
                );

                $("cultureDialogBody").append(frame);
            });

            openDialog($("cultureDialog"));

            $("cultureDialog").scrollTop = 0;

            updateSavedButtons();
        }
    );

    /* ================= SHARE LINKS ================= */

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

        if (!photo) return;

        const card = node(
            "article",
            "source-creator"
        );

        card.append(
            node(
                "h3",
                "",
                photo.photographer
            ),

            node(
                "p",
                "",
                photo.location
            ),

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

        $("searchButton").setAttribute(
            "aria-label",
            open ? "Close search" : "Open search"
        );

        if (open) {
            $("profileSearch").focus();
        }
    }

    $("searchButton").addEventListener(
        "click",
        () => {
            setSearch(
                $("searchPanel").hidden
            );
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

            search(
                $("profileSearch").value
            );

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

    /* ================= LOCAL PROFILE ================= */

    function updateAvatar() {
        const account = read(
            accountKey,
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

            $("displayName").value =
                displayName;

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
                accountKey,
                { name }
            );

            if (!saved) {
                notify(
                    "Could not save your display name."
                );

                return;
            }

            updateAvatar();

            $("accountDialog").close();

            notify(
                "Display name saved in this browser."
            );
        }
    );

    /* ================= OPEN LINKS FROM DISCOVER ================= */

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

    /* ================= SYNC WITH OTHER PAGES ================= */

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

    if (!photos.length) {
        $("readFeature").disabled = true;

        $("cultureStatus").textContent =
            "Stories are temporarily unavailable. " +
            "Please refresh the page.";

        console.error(
            "Culture catalogue missing. Load discover-culture.js " +
            "before culture.js."
        );
    }

    openDeepLink();
})();