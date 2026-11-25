/*
 * COMMUNITY CARDS — LOCAL IMAGES ONLY
 *
 * No API requests.
 * No automatic Wikimedia images.
 * No requests for images while src is empty.
 */

(() => {
    "use strict";

    /*
     * Add your own images here.
     *
     * src:     Local image path.
     * alt:     Description of the photograph.
     * credit:  Photographer's name.
     * source:  Optional source/credit page.
     * caption: Optional caption; otherwise uses the community summary.
     *
     * Leave src empty until the image exists in your project.
     */

    const communityPhotos = {
       yoruba: {
    src: "images/communities/yoruba.webp",
    alt: "Describe the actual photograph here",
    credit: "Photographer’s name",
    source: "",
    caption: "Write the short story behind this photograph here."
},
        hausa: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        igbo: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        alago: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        anaang: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        bachama: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        berom: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        bura: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        chamba: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        edo: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        efik: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        eggon: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        esan: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        fulani: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        gbagyi: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        gwandara: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        ibibio: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        idoma: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        igala: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        ijaw: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        isoko: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        itsekiri: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        jukun: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        kanuri: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        mada: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        migili: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        mumuye: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        ngas: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        nupe: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        ogoni: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        oron: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        shuwa: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        sukur: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        tarok: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        tiv: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        },

        urhobo: {
            src: "",
            alt: "",
            credit: "",
            source: "",
            caption: ""
        }
    };

    /* ================= REMOVE RETIRED IMAGE CACHES ================= */

    try {
        localStorage.removeItem(
            "snapx-nigeria-card-photos-v1"
        );

        localStorage.removeItem(
            "snapx-nigeria-card-photos-v2"
        );
    } catch {
        // These cards do not require browser storage.
    }

    /* ================= ELEMENT HELPER ================= */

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

    /* ================= LOCAL IMAGE PATH ================= */

    function localImage(value) {
        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            return "";
        }

        try {
            const url = new URL(
                value.trim(),
                document.baseURI || location.href
            );

            const allowedProtocols = [
                "http:",
                "https:",
                "file:"
            ];

            if (
                !allowedProtocols.includes(
                    url.protocol
                )
            ) {
                return "";
            }

            const pageOrigin = new URL(
                location.href
            ).origin;

            // Community photographs must belong to this website.
            if (url.origin !== pageOrigin) {
                return "";
            }

            return url.href;
        } catch {
            return "";
        }
    }

    /* ================= OPTIONAL CREDIT LINK ================= */

    function sourceLink(value) {
        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            return "";
        }

        try {
            const url = new URL(
                value.trim(),
                location.href
            );

            return [
                "http:",
                "https:"
            ].includes(url.protocol)
                ? url.href
                : "";
        } catch {
            return "";
        }
    }

    /* ================= COMMUNITY CARD ================= */

    function createCard(story, href) {
        const photo =
            communityPhotos[story.id] || {};

        const item = element(
            "article",
            "story-card community-photo-card local-photo-card"
        );

        item.dataset.communityId =
            story.id;

        /* Photo area */

        const imageLink = element(
            "a",
            "community-photo-link is-empty"
        );

        imageLink.href = href;

        imageLink.setAttribute(
            "aria-label",
            `Explore ${story.title}`
        );

        const placeholder = element(
            "span",
            "community-empty-slot"
        );

        placeholder.setAttribute(
            "aria-hidden",
            "true"
        );

        imageLink.append(placeholder);

        /* Preserve featured-card styling */

        const featured = [
            "yoruba",
            "hausa",
            "igbo"
        ].includes(story.id);

        if (featured) {
            item.classList.add(
                "is-featured-community"
            );
        }

        /* Name, locations and caption */

        const body = element(
            "div",
            "card-body"
        );

        body.append(
            element(
                "h3",
                "",
                story.title
            ),

            element(
                "p",
                "community-location",

                "Community locations: " +
                story.states.join(" · ")
            ),

            element(
                "p",
                "card-summary community-caption",

                photo.caption?.trim() ||
                story.summary ||
                ""
            )
        );

        /* Credits remain hidden until a local photograph loads */

        const credits = element(
            "div",
            "community-photo-credits"
        );

        credits.hidden = true;

        const src = localImage(
            photo.src
        );

        if (src) {
            const image = element(
                "img",
                "community-photo"
            );

            image.alt =
                photo.alt?.trim() ||
                `${story.title} community photograph`;

            image.loading = featured
                ? "eager"
                : "lazy";

            image.fetchPriority = featured
                ? "high"
                : "auto";

            image.decoding = "async";

            if (photo.credit?.trim()) {
                credits.append(
                    element(
                        "p",
                        "",

                        "Photo: " +
                        photo.credit.trim()
                    )
                );
            }

            const source = sourceLink(
                photo.source
            );

            if (source) {
                const a = element(
                    "a",
                    "",
                    "Photo source"
                );

                a.href = source;

                credits.append(a);
            }

            image.addEventListener(
                "load",
                () => {
                    imageLink.classList.remove(
                        "is-empty"
                    );

                    placeholder.hidden = true;

                    credits.hidden =
                        credits.childElementCount === 0;
                },
                { once: true }
            );

            image.addEventListener(
                "error",
                () => {
                    image.remove();

                    placeholder.hidden = false;

                    imageLink.classList.add(
                        "is-empty"
                    );

                    credits.hidden = true;
                },
                { once: true }
            );

            image.src = src;

            imageLink.append(image);
        }

        /* Existing story destination */

        const more = element(
            "a",
            "story-link",
            "Explore this community"
        );

        more.href = href;

        more.dataset.storyId =
            story.id;

        body.append(
            credits,
            more
        );

        item.append(
            imageLink,
            body
        );

        return item;
    }

    /*
     * Compatibility with the existing call in nigeria.js.
     * No API requests or background refreshes happen here.
     */

    function start() {}

    window.snapxNigeriaCardPhotos = {
        createCard,
        start
    };
})();


/* ================= COMPACT TOOLBAR SEARCH ================= */

(() => {
    function initialiseSearch() {
        const input = document.getElementById(
            "storySearch"
        );

        const toolbar = input?.closest(
            ".toolbar-row"
        );

        if (
            !toolbar ||
            document.getElementById(
                "toolbarSearchToggle"
            )
        ) {
            return;
        }

        /* Create the search icon button. */

        const toggle = document.createElement(
            "button"
        );

        toggle.id = "toolbarSearchToggle";
        toggle.type = "button";
        toggle.className = "toolbar-search-toggle";

        toggle.setAttribute(
            "aria-label",
            "Open story search"
        );

        toggle.setAttribute(
            "aria-controls",
            "storySearch"
        );

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.innerHTML = `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
            >
                <circle
                    cx="10.5"
                    cy="10.5"
                    r="6.5"
                ></circle>

                <path d="m16 16 4.5 4.5"></path>
            </svg>
        `;

        toolbar.insertBefore(
            toggle,
            input
        );

        /* Start with only the icon showing. */

        input.hidden = true;

        function setOpen(
            open,
            returnFocus = false
        ) {
            input.hidden = !open;

            toolbar.classList.toggle(
                "search-is-open",
                open
            );

            toggle.setAttribute(
                "aria-expanded",
                String(open)
            );

            toggle.setAttribute(
                "aria-label",

                open
                    ? "Close story search"
                    : "Open story search"
            );

            if (open) {
                input.focus({
                    preventScroll: true
                });
            } else if (returnFocus) {
                toggle.focus({
                    preventScroll: true
                });
            }
        }

        /* Clicking the icon opens or closes search. */

        toggle.addEventListener(
            "click",
            () => {
                setOpen(input.hidden);
            }
        );

        /* Enter or Escape collapses the field.
           The search query stays active. */

        input.addEventListener(
            "keydown",
            event => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    setOpen(false, true);
                }

                if (event.key === "Enter") {
                    event.preventDefault();
                    setOpen(false, true);
                }
            }
        );

        /* Clicking away collapses the field. */

        document.addEventListener(
            "click",
            event => {
                if (
                    !toolbar.contains(
                        event.target
                    )
                ) {
                    setOpen(false);
                }
            }
        );

        /* Keep the existing header search working. */

        const headerSearch =
            document.getElementById(
                "searchButton"
            );

        if (headerSearch) {
            const original =
                headerSearch.onclick;

            headerSearch.onclick = function (event) {
                setOpen(true);

                if (
                    typeof original === "function"
                ) {
                    original.call(
                        this,
                        event
                    );
                }

                input.focus({
                    preventScroll: true
                });

                event.stopPropagation();
            };
        }
    }

    /*
     * Wait until the other deferred page scripts have
     * installed their existing search behaviour.
     */

    if (document.readyState === "complete") {
        initialiseSearch();
    } else {
        document.addEventListener(
            "DOMContentLoaded",
            initialiseSearch,
            { once: true }
        );
    }
})();