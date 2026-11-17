(() => {
    "use strict";

    /* ================= LAUNCH CATALOGUE ================= */

    const resources = [
        {
            id: "golden-hour-kit",
            type: "kits",
            title: "Golden Hour Portraits",
            subtitle: "Portraits in natural light",
            device: "both",
            ready: false,
            related: "golden-hour-checklist",

            description:
                "A planned paid portrait kit with illustrated " +
                "shooting guidance, phone and camera workflows, " +
                "before-and-after editing walkthroughs, " +
                "and practice assignments.",

            topics: [
                "Illustrated natural-light shooting guidance for phones and cameras",
                "Before-and-after examples with step-by-step editing explanations",
                "Practice assignments and a repeatable portrait workflow",
                "Tested editing-app compatibility and final files confirmed before release"
            ],

            cover: "photo-1534528741775-53994a69daeb"
        },
        {
            id: "golden-hour-checklist",
            type: "checklists",
            title: "Golden Hour Shooting Checklist",
            subtitle: "Before you press the shutter",
            device: "both",
            ready: true,

            description:
                "Prepare for changing light and come home " +
                "with a more considered portrait.",

            content: [
                "Check local sunset time and arrive early. Golden-hour duration varies; watch the actual light.",
                "Choose a safe, accessible location and plan your route home before dark.",
                "Agree on the session and intended image use with your subject.",
                "Clean the lens, charge batteries, and check available storage.",
                "Look for a simple background and inspect the edges of the frame.",
                "Try side light and backlight. Never ask your subject to stare at the sun.",
                "Focus carefully on the face and check the nearer eye when appropriate.",
                "Review skin tones and bright areas; adjust exposure to retain important detail.",
                "Keep your device steady and use settings appropriate to subject movement.",
                "Capture a wide portrait, a close portrait, and a detail.",
                "Review focus and exposure as the light changes.",
                "Back up the photographs and note one thing to improve next time."
            ]
        },
        {
            id: "campaign-entry-checklist",
            type: "checklists",
            title: "Campaign Entry Checklist",
            subtitle: "Prepare a thoughtful submission",
            device: "both",
            ready: true,

            description:
                "Review your photographs and process notes " +
                "before entering a Snapx campaign.",

            content: [
                "Read the specific campaign brief, eligibility, entry limit, and deadline timezone.",
                "Choose photographs that respond clearly to the theme.",
                "Confirm you own the work or have the permissions required by the campaign.",
                "For an editing challenge, check the specified source and licence terms.",
                "Inspect focus, accidental distractions, and export quality.",
                "Write a title and caption that explain the idea without inventing facts.",
                "Add a capture or editing breakdown for every required photograph.",
                "Review the final submission order, file names, and any published voting rules."
            ]
        },
        {
            id: "editing-breakdown",
            type: "templates",
            title: "Editing Breakdown Template",
            subtitle: "Explain the choices behind the look",
            device: "both",
            ready: true,

            description:
                "A reusable worksheet for turning your " +
                "edit into a clear learning guide.",

            content: [
                "Photograph title and original creator: ____________________",
                "Capture device and relevant settings: ____________________",
                "Editing app and version: ____________________",
                "Starting point — exposure, colour, and the main problem to solve: ____________________",
                "Step 1 — adjustment and reason: ____________________",
                "Step 2 — adjustment and reason: ____________________",
                "Step 3 — adjustment and reason: ____________________",
                "Local adjustments, masks, or retouching: ____________________",
                "Before-and-after differences: ____________________",
                "What should another photographer adapt for their own image? ____________________",
                "If unedited, explain the light, composition, and capture decisions instead."
            ]
        }
    ];


    /* ================= FUTURE PRODUCT IDEAS ================= */

    const comingNext = [
        {
            id: "street-after-dark-kit",
            type: "kits",
            title: "Street After Dark",
            subtitle: "A future night-photography kit",
            device: "both",
            ready: false,
            related: "campaign-entry-checklist",

            description:
                "A future shooting-and-editing kit for finding " +
                "stories in available light.",

            topics: [
                "Preparing for a safe and purposeful evening shoot",
                "Phone and camera approaches to available light",
                "Illustrated editing examples and practice prompts"
            ]
        },
        {
            id: "photo-story-workbook",
            type: "templates",
            title: "Photo Story Workbook",
            subtitle: "A future storytelling workbook",
            device: "both",
            ready: false,
            related: "editing-breakdown",

            description:
                "A planned illustrated workbook for building " +
                "a stronger photographic sequence.",

            topics: [
                "Planning a focused visual narrative",
                "Choosing an opening, middle and closing frame",
                "Worked examples, sequencing exercises, and self-review prompts"
            ]
        }
    ];


    /* ================= STATE AND HELPERS ================= */

    const $ = id => document.getElementById(id);

    const tabs = {
        all: "All resources",
        free: "Free downloads",
        paid: "Paid kit preview"
    };

    const kindNames = {
        kits: "PHOTO KIT",
        checklists: "FREE CHECKLIST",
        templates: "FREE TEMPLATE"
    };

    const savedKey = "snapx-shop-saved-v1";
    const profileKey = "snapx-shared-profile";

    let activeType = "all";
    let saved = [];
    let toastTimer;
    let drawerTimer;
    let lockCount = 0;
    let previousOverflow = "";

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

    function object(value) {
        return (
            value &&
            typeof value === "object" &&
            !Array.isArray(value)
        ) ? value : {};
    }

    function findResource(id) {
        return [...resources, ...comingNext].find(resource => {
            return resource.id === id;
        });
    }

    const previousSaved = read(savedKey);

    if (Array.isArray(previousSaved)) {
        saved = previousSaved.filter(id => {
            return resources.some(resource => resource.id === id);
        });
    }

    let profileName =
        read(profileKey)?.name ||
        read("snapx-campaign-demo-v1")?.profile?.name ||
        read("snapx-discovery-v1")?.profile?.name ||
        "";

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

    function notify(message) {
        clearTimeout(toastTimer);

        $("shopToast").textContent = message;

        toastTimer = setTimeout(() => {
            $("shopToast").textContent = "";
        }, 4200);
    }


    /* ================= MODALS ================= */

    function openModal(dialog) {
        if (dialog.open) return;

        dialog.returnFocus = document.activeElement;

        if (lockCount++ === 0) {
            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
        }

        dialog.showModal();
    }

    ["shopDrawer", "profileDialog", "shopDialog"].forEach(id => {
        const dialog = $(id);

        dialog.addEventListener("close", () => {
            lockCount = Math.max(0, lockCount - 1);

            if (lockCount === 0) {
                document.body.style.overflow = previousOverflow;
            }

            if (dialog.returnFocus?.isConnected) {
                dialog.returnFocus.focus();
            } else {
                $("shopSearch").focus();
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

            if (!outside) return;

            if (id === "shopDrawer") {
                closeDrawer();
            } else {
                dialog.close();
            }
        });
    });


    /* ================= LEFT DRAWER ================= */

    function closeDrawer(immediate = false) {
        if (!$("shopDrawer").open) return;

        clearTimeout(drawerTimer);

        $("menuButton").setAttribute(
            "aria-expanded",
            "false"
        );

        $("menuButton").setAttribute(
            "aria-label",
            "Open navigation"
        );

        const reducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (immediate || reducedMotion) {
            $("shopDrawer").close();
        } else {
            $("shopDrawer").classList.add("closing");

            drawerTimer = setTimeout(() => {
                $("shopDrawer").close();
            }, 250);
        }
    }

    $("menuButton").addEventListener("click", () => {
        setHeaderSearch(false);

        clearTimeout(drawerTimer);

        $("shopDrawer").classList.remove("closing");

        openModal($("shopDrawer"));

        $("menuButton").setAttribute(
            "aria-expanded",
            "true"
        );

        $("menuButton").setAttribute(
            "aria-label",
            "Close navigation"
        );

        $("closeDrawer").focus();
    });

    $("closeDrawer").addEventListener("click", () => {
        closeDrawer();
    });

    $("shopDrawer").addEventListener("cancel", event => {
        event.preventDefault();

        closeDrawer();
    });

    $("shopDrawer").addEventListener("close", () => {
        clearTimeout(drawerTimer);

        $("shopDrawer").classList.remove("closing");

        $("menuButton").setAttribute(
            "aria-expanded",
            "false"
        );

        $("menuButton").setAttribute(
            "aria-label",
            "Open navigation"
        );
    });

    $("shopDrawer").querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            closeDrawer(true);
        });
    });


    /* ================= PROFILE INITIAL ================= */

    function updateAvatar(name) {
        profileName = typeof name === "string"
            ? name.trim()
            : "";

        $("profileButton").textContent = profileName
            ? Array.from(profileName)[0].toLocaleUpperCase()
            : "?";

        $("profileButton").title = profileName
            ? `${profileName} · Edit demo profile`
            : "Create your demo profile";

        $("profileButton").setAttribute(
            "aria-label",
            $("profileButton").title
        );
    }

    $("profileButton").addEventListener("click", () => {
        setHeaderSearch(false);

        $("profileForm").elements.displayName.value = profileName;

        openModal($("profileDialog"));

        $("profileForm").elements.displayName.focus();
    });

    $("closeProfile").addEventListener("click", () => {
        $("profileDialog").close();
    });

    $("profileForm").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("profileForm")
            .elements.displayName.value.trim();

        if (!name) {
            notify("Enter a display name.");
            return;
        }

        const stored = store(profileKey, { name });

        [
            "snapx-campaign-demo-v1",
            "snapx-discovery-v1"
        ].forEach(key => {
            const existing = object(read(key));

            existing.profile = { name };

            store(key, existing);
        });

        updateAvatar(name);

        $("profileDialog").close();

        notify(
            stored
                ? "Display name saved in this browser."
                : "Display name saved for this visit only."
        );
    });

    window.addEventListener("storage", event => {
        if (event.key === profileKey) {
            updateAvatar(
                read(profileKey)?.name || ""
            );
        }

        if (event.key === savedKey) {
            const ids = read(savedKey);

            saved = Array.isArray(ids)
                ? ids.filter(id => {
                    return resources.some(resource => {
                        return resource.id === id;
                    });
                })
                : [];

            render();
        }
    });


    /* ================= SEARCH ================= */

    function setHeaderSearch(open) {
        $("headerSearchPanel").hidden = !open;

        $("searchButton").setAttribute(
            "aria-expanded",
            String(open)
        );

        $("searchButton").setAttribute(
            "aria-label",
            open ? "Close search" : "Open search"
        );

        if (open) $("headerSearch").focus();
    }

    $("searchButton").addEventListener("click", () => {
        setHeaderSearch(
            $("headerSearchPanel").hidden
        );
    });

    $("closeHeaderSearch").addEventListener("click", () => {
        setHeaderSearch(false);

        $("searchButton").focus();
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".shop-header")) {
            setHeaderSearch(false);
        }
    });

    document.querySelector(".shop-header").addEventListener(
        "keydown",
        event => {
            if (
                event.key === "Escape" &&
                !$("headerSearchPanel").hidden
            ) {
                setHeaderSearch(false);

                $("searchButton").focus();
            }
        }
    );

    function searchChanged(value) {
        $("shopSearch").value = value;
        $("headerSearch").value = value;

        render();
    }

    $("shopSearch").addEventListener("input", event => {
        searchChanged(event.target.value);
    });

    $("headerSearch").addEventListener("input", event => {
        searchChanged(event.target.value);
    });

    function scrollResources() {
        const reducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        $("resources").scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start"
        });
    }

    $("headerSearchForm").addEventListener("submit", event => {
        event.preventDefault();

        searchChanged(
            $("headerSearch").value
        );

        setHeaderSearch(false);

        $("headerSearch").blur();

        scrollResources();

        $("resources").setAttribute("tabindex", "-1");

        $("resources").focus({
            preventScroll: true
        });
    });


    /* ================= FILTERS ================= */

    Object.entries(tabs).forEach(([type, title]) => {
        const count = type === "all"
            ? resources.length
            : resources.filter(resource => {
                return type === "free"
                    ? resource.ready
                    : !resource.ready;
            }).length;

        const tab = button(
            `${title} (${count})`,
            "",
            () => {
                activeType = type;

                render();
            }
        );

        tab.dataset.type = type;

        $("resourceTabs").append(tab);
    });

    ["sortResources", "savedOnly"].forEach(id => {
        $(id).addEventListener("change", render);
    });

    function matchesFilters(resource) {
        const query = $("shopSearch").value
            .trim()
            .toLowerCase();

        const matchesType =
            activeType === "all" ||
            (
                activeType === "free"
                    ? resource.ready
                    : !resource.ready
            );

        const matchesSaved =
            !$("savedOnly").checked ||
            saved.includes(resource.id);

        const searchableText = [
            resource.title,
            resource.subtitle,
            resource.description,
            "phone camera"
        ].join(" ").toLowerCase();

        return (
            matchesType &&
            matchesSaved &&
            searchableText.includes(query)
        );
    }

    function render() {
        const matches = resources.filter(matchesFilters);

        if ($("sortResources").value === "az") {
            matches.sort((a, b) => {
                return a.title.localeCompare(b.title);
            });
        }

        $("resourceGrid").replaceChildren();

        const fragment = document.createDocumentFragment();

        matches.forEach(resource => {
            fragment.append(createCard(resource));
        });

        $("resourceGrid").append(fragment);

        const status =
            `${matches.length} ` +
            `${matches.length === 1 ? "resource" : "resources"}`;

        $("resultCount").textContent = status;

        $("headerSearchStatus").textContent =
            status + " · Current catalogue filters apply.";

        $("shopEmpty").hidden = matches.length > 0;

        $("resourceTabs").querySelectorAll("button").forEach(tab => {
            tab.setAttribute(
                "aria-pressed",
                String(tab.dataset.type === activeType)
            );
        });
    }

    function resetFilters() {
        activeType = "all";

        $("shopSearch").value = "";
        $("headerSearch").value = "";

        $("sortResources").value = "featured";

        $("savedOnly").checked = false;

        render();
    }

    $("resetShop").addEventListener("click", () => {
        resetFilters();

        $("shopSearch").focus();
    });

    $("browseFree").addEventListener("click", () => {
        resetFilters();

        activeType = "free";

        render();

        scrollResources();
    });


    /* ================= SAVED RESOURCES ================= */

    function updateSave(element, id) {
        const resource = findResource(id);

        const active = saved.includes(id);

        element.textContent = active
            ? "Saved ✓"
            : "Save +";

        element.setAttribute(
            "aria-pressed",
            String(active)
        );

        element.setAttribute(
            "aria-label",
            `${active ? "Unsave" : "Save"} ${resource.title}`
        );
    }

    function toggleSave(id) {
        const index = saved.indexOf(id);

        if (index < 0) {
            saved.push(id);
        } else {
            saved.splice(index, 1);
        }

        const stored = store(savedKey, saved);

        document.querySelectorAll(
            "[data-resource-save]"
        ).forEach(element => {
            if (element.dataset.resourceSave === id) {
                updateSave(element, id);
            }
        });

        if ($("savedOnly").checked) {
            const focused = document.activeElement;

            render();

            if (!focused?.isConnected) {
                $("shopSearch").focus();
            }
        }

        notify(
            (
                saved.includes(id)
                    ? "Resource saved."
                    : "Resource removed from saved."
            ) +
            (
                stored
                    ? " Stored in this browser."
                    : " Saved for this visit only."
            )
        );
    }


    /* ================= PRODUCT CARDS ================= */

    function createCard(resource) {
        const card = node(
            "article",
            resource.ready
                ? "resource-card"
                : "resource-card featured"
        );

        const cover = node("div", "resource-cover");

        const open = button(
            "",
            "cover-open",
            () => openResource(resource.id)
        );

        open.setAttribute(
            "aria-label",
            `Preview ${resource.title}`
        );

        if (resource.ready) {
            const index = resources.indexOf(resource);

            const visual = node(
                "span",
                `notes-cover tone-${index % 4}`
            );

            visual.append(
                node("small", "", "SNAPX FIELD NOTES"),

                node("strong", "", resource.subtitle),

                node(
                    "span",
                    "",
                    kindNames[resource.type]
                )
            );

            open.append(visual);

        } else {
            const image = node("img");

            image.src =
                `https://images.unsplash.com/${resource.cover}` +
                "?auto=format&fit=crop&w=900&q=80";

            image.alt =
                `Sample cover for ${resource.title}`;

            image.loading = "lazy";

            open.append(
                image,

                node(
                    "span",
                    "preview-label",
                    "FEATURED PAID KIT · PREVIEW"
                )
            );
        }

        const saveButton = button(
            "",
            "save-resource",
            () => toggleSave(resource.id)
        );

        saveButton.dataset.resourceSave = resource.id;

        updateSave(saveButton, resource.id);

        cover.append(open, saveButton);

        const body = node("div", "resource-body");

        body.append(
            node(
                "span",
                "resource-kind",
                kindNames[resource.type]
            ),

            node("h3", "", resource.title),

            node(
                "p",
                "resource-description",
                resource.description
            )
        );

        const tags = node("div", "resource-tags");

        tags.append(
            node("span", "", "Phone & camera"),

            node(
                "span",
                "",
                resource.ready
                    ? "TXT download"
                    : "Coming soon"
            )
        );

        const bottom = node("div", "resource-bottom");

        const price = node(
            "span",
            "resource-price",
            resource.ready
                ? "Free"
                : "Paid kit · Coming soon"
        );

        price.append(
            node(
                "small",
                "",
                resource.ready
                    ? "No account needed"
                    : "Price not announced"
            )
        );

        bottom.append(
            price,

            button(
                resource.ready
                    ? "View guide ↗"
                    : "Preview ↗",

                "button dark",

                () => openResource(resource.id)
            )
        );

        body.append(tags, bottom);

        card.append(cover, body);

        return card;
    }


    /* ================= FREE DOWNLOADS ================= */

    function downloadResource(resource) {
        if (!resource.ready) {
            notify(
                "This product is a preview. " +
                "Files are not available yet."
            );

            return;
        }

        const text = [
            `SNAPX — ${resource.title.toUpperCase()}`,

            resource.subtitle,

            "Phone & camera",

            "",

            resource.description,

            "",

            ...resource.content.map((line, index) => {
                return `${index + 1}. ${line}\n`;
            }),

            "",

            "Free for personal learning use. This text download " +
            "does not include cover photographs, preset files, " +
            "legal releases, or paid product files.",

            "© 2026 snapX."
        ].join("\n");

        const blob = new Blob([text], {
            type: "text/plain;charset=utf-8"
        });

        const url = URL.createObjectURL(blob);

        const downloadLink = node("a");

        downloadLink.href = url;

        downloadLink.download =
            `snapx-${resource.id}.txt`;

        document.body.append(downloadLink);

        downloadLink.click();

        downloadLink.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 10000);

        notify(
            "Download requested. " +
            "Check your browser’s downloads."
        );
    }


    /* ================= RESOURCE DETAILS ================= */

    function openResource(id) {
        if (id === "golden-hour-kit") {
    window.location.href = "product.html?id=golden-hour-kit";
    return;
}
        const resource = findResource(id);

        if (!resource) return;

        $("shopDialogLabel").textContent = resource.ready
            ? kindNames[resource.type]
            : "PAID PRODUCT PREVIEW";

        $("shopDialogTitle").textContent =
            resource.title;

        $("shopDialogBody").replaceChildren();

        openModal($("shopDialog"));

        $("closeShopDialog").focus();

        $("shopDialog").scrollTop = 0;

        $("shopDialogBody").append(
            node(
                "p",
                "dialog-copy",
                resource.description
            )
        );

        const tags = node("div", "dialog-tags");

        tags.append(
            node("span", "", "Phone & camera"),

            node(
                "span",
                "",
                resource.ready
                    ? "Free · TXT"
                    : "Coming soon · Product preview"
            )
        );

        $("shopDialogBody").append(tags);

        if (resource.ready) {
            const list = node(
                resource.type === "templates" ? "ul" : "ol",
                "resource-content"
            );

            resource.content.forEach(text => {
                list.append(node("li", "", text));
            });

            $("shopDialogBody").append(
                list,

                node(
                    "p",
                    "format-note",

                    "Download the complete resource as a plain " +
                    "text (.txt) file. No account, email address, " +
                    "or payment is required."
                )
            );

        } else {
            $("shopDialogBody").append(
                node(
                    "p",
                    "dialog-copy",

                    "This product is being planned. Purchase " +
                    "and checkout are not open. Final contents, " +
                    "price, file formats, and any software " +
                    "compatibility will be confirmed before release."
                ),

                node("h3", "", "Planned contents")
            );

            const list = node(
                "ul",
                "resource-content"
            );

            resource.topics.forEach(text => {
                list.append(node("li", "", text));
            });

            $("shopDialogBody").append(list);
        }

        const actions = node(
            "div",
            "dialog-actions"
        );

        actions.append(
            button(
                resource.ready
                    ? "Download free (.txt) ↗"
                    : "Try a related free resource ↗",

                "button dark",

                () => {
                    if (resource.ready) {
                        downloadResource(resource);
                    } else {
                        openResource(resource.related);
                    }
                }
            )
        );

        if (resources.includes(resource)) {
            const saveButton = button(
                "",
                "button outline",
                () => toggleSave(resource.id)
            );

            saveButton.dataset.resourceSave = resource.id;

            updateSave(saveButton, resource.id);

            actions.append(saveButton);
        }

        actions.append(
            button(
                "Share resource",
                "button outline",
                () => showShare(resource)
            )
        );

        $("shopDialogBody").append(actions);
    }


    /* ================= SHARE LINKS ================= */

    function showShare(resource) {
        const url = new URL(location.href);

        url.hash =
            `resource=${encodeURIComponent(resource.id)}`;

        let panel = $("shopDialogBody").querySelector(
            ".share-panel"
        );

        if (panel) {
            panel.querySelector("input").focus();
            return;
        }

        panel = node("div", "share-panel");

        panel.append(
            node(
                "p",
                "format-note",

                location.protocol === "file:"
                    ? "This is a local file URL. Host the page " +
                      "on your website before sharing."
                    : "Share the resource preview. Free downloads " +
                      "do not require an account."
            )
        );

        const input = node(
            "input",
            "resource-link"
        );

        input.readOnly = true;
        input.value = url.href;

        input.setAttribute(
            "aria-label",
            "Resource share link"
        );

        panel.append(input);

        const actions = node(
            "div",
            "dialog-actions"
        );

        actions.append(
            button(
                "Copy link",
                "button outline",
                async () => {
                    try {
                        if (!navigator.clipboard) {
                            throw new Error();
                        }

                        await navigator.clipboard.writeText(
                            input.value
                        );

                        notify("Resource link copied.");

                    } catch {
                        input.focus();
                        input.select();

                        notify(
                            "Select and copy the link using " +
                            "your browser’s copy command."
                        );
                    }
                }
            )
        );

        if (navigator.share) {
            actions.append(
                button(
                    "Share…",
                    "button outline",
                    async () => {
                        try {
                            await navigator.share({
                                title: resource.title,
                                url: input.value
                            });

                        } catch (error) {
                            if (error.name !== "AbortError") {
                                notify(
                                    "Sharing is unavailable here. " +
                                    "Copy the link instead."
                                );
                            }
                        }
                    }
                )
            );
        }

        panel.append(actions);

        $("shopDialogBody").append(panel);

        input.focus();
    }


    /* ================= COMING NEXT ================= */

    comingNext.forEach(resource => {
        const card = node("article", "coming-card");

        card.append(
            node(
                "span",
                "eyebrow",
                "COMING NEXT · PRODUCT IDEA"
            ),

            node("h3", "", resource.title),

            node("p", "", resource.description),

            button(
                "See what is planned ↗",
                "button outline",
                () => openResource(resource.id)
            )
        );

        $("comingNextGrid").append(card);
    });


    /* ================= CLOSE AND DEEP LINKS ================= */

    $("closeShopDialog").addEventListener("click", () => {
        $("shopDialog").close();
    });

    function openDeepLink() {
        const id = new URLSearchParams(
            location.hash.slice(1)
        ).get("resource");

        if (id) {
            openResource(id);
        }
    }

    window.addEventListener(
        "hashchange",
        openDeepLink
    );


    /* ================= INITIALIZE ================= */

    $("heroCount").textContent =
        "3 free downloads · 1 featured paid-kit preview";

    updateAvatar(profileName);

    render();

    openDeepLink();

})();