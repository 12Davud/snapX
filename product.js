(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const productId = "golden-hour-kit";

    const savedKey = "snapx-shop-saved-v1";
    const profileKey = "snapx-shared-profile";

    let saved = [];
    let profileName = "";
    let toastTimer;
    let drawerTimer;
    let lockCount = 0;
    let previousOverflow = "";


    /* ================= FREE SAMPLE CONTENT ================= */

    const checklist = [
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
    ];


    /* ================= STORAGE HELPERS ================= */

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

    const stored = read(savedKey);

    if (Array.isArray(stored)) {
        saved = stored.filter(id => {
            return typeof id === "string";
        });
    }

    profileName =
        read(profileKey)?.name ||
        read("snapx-campaign-demo-v1")?.profile?.name ||
        read("snapx-discovery-v1")?.profile?.name ||
        "";


    /* ================= STATUS MESSAGES ================= */

    function notify(message) {
        clearTimeout(toastTimer);

        $("shopToast").textContent = message;

        toastTimer = setTimeout(() => {
            $("shopToast").textContent = "";
        }, 4200);
    }


    /* ================= MODAL HELPERS ================= */

    function openModal(dialog) {
        if (dialog.open) return;

        dialog.returnFocus = document.activeElement;

        if (lockCount++ === 0) {
            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
        }

        dialog.showModal();
    }

    ["shopDrawer", "profileDialog"].forEach(id => {
        const dialog = $(id);

        dialog.addEventListener("close", () => {
            lockCount = Math.max(0, lockCount - 1);

            if (lockCount === 0) {
                document.body.style.overflow = previousOverflow;
            }

            dialog.returnFocus?.focus();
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
        setSearch(false);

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
        setSearch(false);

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
            const data = object(read(key));

            data.profile = { name };

            store(key, data);
        });

        updateAvatar(name);

        $("profileDialog").close();

        notify(
            stored
                ? "Display name saved in this browser."
                : "Display name saved for this visit only."
        );
    });


    /* ================= SAVED KIT ================= */

    function updateSaved() {
        const active = saved.includes(productId);

        $("saveProduct").textContent = active
            ? "Saved ✓"
            : "Save kit +";

        $("saveProduct").setAttribute(
            "aria-pressed",
            String(active)
        );

        $("saveProduct").setAttribute(
            "aria-label",
            active
                ? "Unsave Golden Hour Portraits"
                : "Save Golden Hour Portraits"
        );
    }

    $("saveProduct").addEventListener("click", () => {
        const index = saved.indexOf(productId);

        if (index < 0) {
            saved.push(productId);
        } else {
            saved.splice(index, 1);
        }

        const stored = store(savedKey, saved);

        updateSaved();

        notify(
            (
                saved.includes(productId)
                    ? "Kit saved."
                    : "Kit removed from saved."
            ) +
            (
                stored
                    ? " Stored in this browser."
                    : " Saved for this visit only."
            )
        );
    });

    window.addEventListener("storage", event => {
        if (event.key === profileKey) {
            updateAvatar(
                read(profileKey)?.name || ""
            );
        }

        if (event.key === savedKey) {
            const data = read(savedKey);

            saved = Array.isArray(data)
                ? data.filter(id => typeof id === "string")
                : [];

            updateSaved();
        }
    });


    /* ================= PRODUCT SEARCH ================= */

    function setSearch(open) {
        $("headerSearchPanel").hidden = !open;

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

    function searchProduct() {
        const query = $("headerSearch").value
            .trim()
            .toLowerCase();

        const sections = [
            ...document.querySelectorAll(
                "#productContent > section"
            )
        ];

        const matches = [];

        sections.forEach(section => {
            const found =
                Boolean(query) &&
                section.innerText.toLowerCase().includes(query);

            section.classList.toggle(
                "product-search-match",
                found
            );

            if (found) {
                matches.push(section);
            }
        });

        $("headerSearchStatus").textContent = query
            ? `${matches.length} matching ` +
              `${matches.length === 1 ? "section" : "sections"}` +
              " in this product preview."
            : "Search this product’s details, planned contents, and FAQs.";

        return matches;
    }

    $("searchButton").addEventListener("click", () => {
        setSearch(
            $("headerSearchPanel").hidden
        );
    });

    $("closeHeaderSearch").addEventListener("click", () => {
        setSearch(false);

        $("searchButton").focus();
    });

    $("headerSearch").addEventListener(
        "input",
        searchProduct
    );

    document.addEventListener("click", event => {
        if (!event.target.closest(".shop-header")) {
            setSearch(false);
        }
    });

    document.querySelector(".shop-header").addEventListener(
        "keydown",
        event => {
            if (
                event.key === "Escape" &&
                !$("headerSearchPanel").hidden
            ) {
                setSearch(false);

                $("searchButton").focus();
            }
        }
    );

    $("headerSearchForm").addEventListener("submit", event => {
        event.preventDefault();

        const matches = searchProduct();

        if (!matches.length) {
            $("headerSearch").focus();
            return;
        }

        setSearch(false);

        $("headerSearch").blur();

        matches[0].setAttribute("tabindex", "-1");

        matches[0].scrollIntoView({
            behavior: matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth",

            block: "start"
        });

        matches[0].focus({
            preventScroll: true
        });

        notify(
            `${matches.length} matching sections highlighted.`
        );
    });


    /* ================= DEVICE WORKFLOWS ================= */

    function setWorkflow(device) {
        const phone = device === "phone";

        $("phonePanel").hidden = !phone;
        $("cameraPanel").hidden = phone;

        $("phoneWorkflow").setAttribute(
            "aria-pressed",
            String(phone)
        );

        $("cameraWorkflow").setAttribute(
            "aria-pressed",
            String(!phone)
        );

        searchProduct();
    }

    $("phoneWorkflow").addEventListener("click", () => {
        setWorkflow("phone");
    });

    $("cameraWorkflow").addEventListener("click", () => {
        setWorkflow("camera");
    });


    /* ================= FREE SAMPLE DOWNLOAD ================= */

    function downloadSample() {
        const text = [
            "SNAPX — GOLDEN HOUR SHOOTING CHECKLIST",

            "A free starting point for phone and camera portrait photography.",

            "",

            ...checklist.map((line, index) => {
                return `${index + 1}. ${line}\n`;
            }),

            "",

            "PRACTICE: Make a portrait with side light, one " +
            "with backlight, and one wider environmental frame. " +
            "Compare the expression, background, and exposure.",

            "",

            "Free for personal learning use. This text download " +
            "does not contain paid kit pages, stock photographs, " +
            "or presets.",

            "© 2026 snapX."
        ].join("\n");

        const blob = new Blob([text], {
            type: "text/plain;charset=utf-8"
        });

        const url = URL.createObjectURL(blob);

        const downloadLink = document.createElement("a");

        downloadLink.href = url;

        downloadLink.download =
            "snapx-golden-hour-checklist.txt";

        document.body.append(downloadLink);

        downloadLink.click();

        downloadLink.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 10000);

        notify(
            "Checklist download requested. " +
            "Check your browser’s downloads."
        );
    }

    $("downloadSample").addEventListener(
        "click",
        downloadSample
    );

    $("downloadSampleBottom").addEventListener(
        "click",
        downloadSample
    );


    /* ================= SHARE PRODUCT ================= */

    $("shareProduct").addEventListener("click", () => {
        const url = new URL(location.href);

        url.searchParams.set("id", productId);

        url.hash = "";

        $("productShareUrl").value = url.href;

        $("productSharePanel").hidden = false;

        $("productShareNote").textContent =
            location.protocol === "file:"
                ? "This is a local file URL. Host the page " +
                  "on your website before sharing."
                : "This link opens the product preview, " +
                  "not a checkout page.";

        $("productShareUrl").focus();
    });

    $("copyProductLink").addEventListener("click", async () => {
        const input = $("productShareUrl");

        try {
            if (!navigator.clipboard) {
                throw new Error();
            }

            await navigator.clipboard.writeText(
                input.value
            );

            notify("Product link copied.");

        } catch {
            input.focus();
            input.select();

            notify(
                "Select and copy the link using " +
                "your browser’s copy command."
            );
        }
    });


    /* ================= PRODUCT ID CHECK ================= */

    const requestedId =
        new URLSearchParams(location.search).get("id") ||
        productId;

    if (requestedId !== productId) {
        $("productContent").hidden = true;

        $("productMissing").hidden = false;

        document.title = "Product preview not found | snapX";
    }


    /* ================= INITIALIZE ================= */

    updateAvatar(profileName);

    updateSaved();

    searchProduct();

})();