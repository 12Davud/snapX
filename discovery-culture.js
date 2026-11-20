/* SHARED CULTURE CATALOGUE + HOMEPAGE DISCOVER INTEGRATION */

(() => {
    "use strict";

    /* ================= SHARED PHOTO CATALOGUE ================= */

    const cultureStories = [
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
                "than only through its skyline. The source identifies " +
                "Lagos without naming a particular neighbourhood."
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
                "scenes. The source does not identify the beach by name."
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
                "are visible parts of the celebration. The source does " +
                "not name the event, so this caption does not assign " +
                "a festival or community identity."
        },
        {
            id: "dutse-drums",
            photo: "36866593",
            category: "traditions",
            title: "Rhythm at the gathering",
            photographer: "Rabi'u Ibrahim",
            location: "Dutse, Jigawa, Nigeria",
            slug: "festive-african-drum-celebration-in-dutse-nigeria",
            alt: "Drummers at an outdoor celebration in Dutse",

            story:
                "Drummers stand within an outdoor celebration in Dutse. " +
                "A still image cannot carry the sound, but the instruments " +
                "and gathering invite attention to performance. The " +
                "source confirms the location and festive scene without " +
                "establishing a specific ceremony."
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
                "attention from the finished garment to the making. " +
                "Paired editorially with the Kano dyeing photograph, " +
                "it offers another view of textile work. The photographs " +
                "are not presented as one workshop or production sequence."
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
                "A man works at a dyeing pit in Kano. The photograph " +
                "directs attention to a stage of textile making that " +
                "is less visible when cloth is worn or displayed. " +
                "The source identifies the city and activity, " +
                "but not a particular workshop."
        },
        {
            id: "jos-cooking",
            photo: "36707710",
            category: "food",
            title: "Before the meal is served",
            photographer: "Jagaba Denis",
            location: "Jos, Plateau, Nigeria",
            slug: "traditional-african-cooking-scene-in-jos-nigeria",
            alt: "Women preparing food over an open fire in Jos",
            series: true,

            story:
                "The source describes women preparing jollof rice over " +
                "an open fire in Jos. Here the food story begins with " +
                "preparation and the people doing the work, rather than " +
                "the plated meal. Their names and the occasion are " +
                "not supplied by the source."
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
                "Abuja café setting. The photograph brings contemporary " +
                "dining into this cultural selection. It can be viewed " +
                "beside the Jos cooking image without suggesting that " +
                "the two scenes share a kitchen or occasion."
        },
        {
            id: "lagos-bridge",
            photo: "36790125",
            category: "places",
            title: "Paths across the city",
            photographer: "Ademola Adeola",
            location: "Lagos, Nigeria",
            slug: "busy-pedestrian-bridge-in-lagos-nigeria",
            alt: "People crossing a pedestrian bridge in Lagos",
            series: true,

            story:
                "An overhead view turns a Lagos pedestrian bridge into " +
                "a study of movement. The image draws attention to the " +
                "routes people share while travelling through the city. " +
                "The source does not name the bridge or the people " +
                "crossing it."
        },
        {
            id: "lagos-vendor",
            photo: "35787368",
            category: "places",
            title: "A pause beside the market",
            photographer: "Ademola Adeola",
            location: "Lagos, Nigeria",
            slug: "street-vendor-in-lagos-market-at-sunset",
            alt: "A vendor seated beside a poster-covered wall in Lagos",

            story:
                "A seated street vendor and a wall of posters form " +
                "this Lagos scene. The photograph offers a quieter " +
                "moment within the market environment. The person’s " +
                "name, working hours, and thoughts are not supplied " +
                "by the source."
        },
        {
            id: "lagos-companions",
            photo: "30722793",
            category: "places",
            title: "People within the city",
            photographer: "ezecutiveshot",
            location: "Lagos, Nigeria",
            slug: "urban-scene-in-lagos-with-elderly-man-and-companions",
            alt: "An older man and other people in a Lagos street scene",

            story:
                "An older man and other people appear within a Lagos " +
                "street setting. The photograph invites attention to " +
                "people as part of the city’s story. Their relationships " +
                "and the occasion are not established by the linked " +
                "description."
        },
        {
            id: "lagos-from-above",
            photo: "27857468",
            category: "places",
            title: "Where the city meets the coast",
            photographer: "Ben Iwara",
            location: "Lagos, Nigeria",
            slug: "an-aerial-view-of-the-beach-and-ocean",
            alt: "An aerial view of the Lagos coastline and buildings",
            series: true,

            story:
                "Coastline and cityscape appear together in this aerial " +
                "view. Seen from above, the relationship between the " +
                "built environment and the water becomes the subject. " +
                "The source identifies Lagos without specifying a " +
                "neighbourhood or beach name."
        },
        {
            id: "lagos-by-the-sea",
            photo: "27914080",
            category: "places",
            title: "Time beside the sea",
            photographer: "Ben Iwara",
            location: "Lagos, Nigeria",
            slug: "a-man-and-woman-standing-on-the-beach",
            alt: "A man and woman standing beside the sea in Lagos",

            story:
                "Two people stand beside the ocean in Lagos. The " +
                "shoreline provides a setting for a quieter human " +
                "moment within the coastal city. This caption does " +
                "not assign names, personal histories, or a reason " +
                "for their visit."
        },
        {
            id: "katsina-stitches",
            photo: "40785843",
            category: "craft",
            title: "The detail in each stitch",
            photographer: "Umar Aliyu",
            location: "Katsina, Nigeria",
            slug: "detailed-view-of-traditional-fabric-crafting-in-nigeria",
            alt: "A close view of hands sewing fabric in Katsina",
            series: true,

            story:
                "Hands working on fabric bring the making process " +
                "forward in this Katsina photograph. Rather than " +
                "showing only a completed garment, the image focuses " +
                "on material and manual work. The source does not " +
                "identify the maker by name."
        },
        {
            id: "katsina-textile",
            photo: "40785947",
            category: "craft",
            title: "The maker and the material",
            photographer: "Finalchoice",
            location: "Katsina, Nigeria",
            slug: "artisan-crafts-traditional-textile-with-care",
            alt: "An artisan working on a textile in Katsina",
            series: true,

            story:
                "An artisan working on fabric provides another view " +
                "of textile craftsmanship in Katsina. The photograph " +
                "connects the work to the person carrying it out. " +
                "It is shown as an independent image, rather than " +
                "proof of a single production sequence."
        },
        {
            id: "market-pottery",
            photo: "29630126",
            category: "craft",
            title: "Craft on display",
            photographer: "Darkshade Photos",
            location: "Nigeria — exact locality not supplied",
            slug: "colorful-pottery-display-at-nigerian-market",
            alt: "Pottery and crafts at an outdoor Nigerian market",

            story:
                "Pottery and other craft items are displayed at an " +
                "outdoor market in Nigeria. The arrangement brings " +
                "making, display, and exchange into the same frame. " +
                "The source does not identify a specific town or maker."
        },
        {
            id: "durbar-riders",
            photo: "32701402",
            category: "traditions",
            title: "Riders at the Durbar",
            photographer: "G star Media",
            location: "Nigeria — specific city not supplied",
            slug: "traditional-nigerian-durbar-festival-celebration",
            alt: "Riders in colourful attire at a Nigerian Durbar festival",

            story:
                "The source identifies this photograph as a Nigerian " +
                "Durbar festival scene with riders in colourful attire. " +
                "The frame invites attention to dress and procession. " +
                "A specific city, date, and participants’ identities " +
                "are not established by the linked description."
        },
        {
            id: "abuja-festival",
            photo: "30067176",
            category: "traditions",
            title: "Gathered for the occasion",
            photographer: "Deji Prince",
            location: "Abuja, FCT, Nigeria",
            slug: "traditional-nigerian-festival-celebration-in-abuja",
            alt: "People at a cultural celebration in Abuja",

            story:
                "Traditional attire and a gathered crowd feature in " +
                "this Abuja photograph. It adds another place and " +
                "perspective to the celebration selection. The source " +
                "does not name the festival, so the caption does not " +
                "assign a particular event or community identity."
        },
        {
            id: "jos-jollof-pot",
            photo: "36707706",
            category: "food",
            title: "The meal in the making",
            photographer: "Jagaba Denis",
            location: "Jos, Plateau, Nigeria",
            slug: "traditional-nigerian-cooking-of-jollof-rice",
            alt: "A large cooking pot during outdoor food preparation",
            series: true,

            story:
                "A large cooking pot brings food preparation into " +
                "close view. The linked source describes jollof " +
                "preparation in Jos. It can be viewed beside the wider " +
                "cooking image as an editorial pairing, without " +
                "inventing a guest list or family story."
        },
        {
            id: "lagos-style",
            photo: "37550186",
            category: "craft",
            title: "Style in the frame",
            photographer: "RAHEEM OLUWADAMILARE",
            location: "Lagos, Nigeria",
            slug: "elegant-portrait-of-a-woman-in-lagos-nigeria",
            alt: "A woman wearing a hat and pearls in a Lagos portrait",

            story:
                "A hat and pearls shape this portrait photographed " +
                "in Lagos. It brings contemporary personal style " +
                "into the cultural selection. The clothing is not " +
                "used to infer the subject’s ethnicity, occupation, " +
                "or a particular ceremony."
        }
    ];

    /*
       Publish the catalogue first.
       culture.js uses this on the standalone Culture page.
    */
    window.snapxCultureCatalog = cultureStories;

    /* ================= HOMEPAGE CHECK ================= */

    const tabs = document.getElementById("categoryTabs");

    // The Culture page needs only the catalogue above.
    if (!tabs || typeof allPhotos === "undefined") {
        return;
    }

    if (document.getElementById("discoverCultureFilter")) {
        return;
    }

    const saveKey = "snapx-culture-saved-v1";

    /* ================= KEEP DISCOVER AT 60 PHOTOS ================= */

    const limits = {
        street: 7,
        portraits: 7,
        architecture: 7,
        fashion: 7,
        nature: 6,
        documentary: 6
    };

    const retained = [];

    Object.entries(limits).forEach(([name, count]) => {
        retained.push(
            ...allPhotos
                .filter(photo => photo.category === name)
                .slice(0, count)
        );
    });

    const landscapePhotos = [
        "36703363",
        "30493371",
        "35415673",
        "36866593",
        "36790125",
        "35787368",
        "27857468"
    ];

    const culturePhotos = cultureStories.map(
        (story, index) => ({
            id: story.id,

            image:
                "https://images.pexels.com/photos/" +
                story.photo +
                "/pexels-photo-" +
                story.photo +
                ".jpeg?auto=compress&cs=tinysrgb&w=1000",

            category: "culture",
            creator: "culture-source-" + story.photo,
            title: story.title,

            likes: 0,
            featured: index * 6 + 2,
            created: 0,

            orientation: landscapePhotos.includes(story.photo)
                ? "landscape"
                : "portrait",

            cultureStory: story
        })
    );

    allPhotos = [
        ...retained,
        ...culturePhotos
    ];

    if (!categories.includes("culture")) {
        categories.push("culture");
    }

    /* ================= CULTURE FILTER ================= */

    tabs.querySelectorAll(
        'a[href="culture.html"]'
    ).forEach(link => {
        link.remove();
    });

    const cultureButton = button(
        "Culture",
        "",
        () => {
            category = "culture";
            render();
        }
    );

    cultureButton.id = "discoverCultureFilter";
    cultureButton.dataset.value = "culture";

    const allButton = tabs.querySelector(
        'button[data-value="all"]'
    );

    if (allButton) {
        allButton.after(cultureButton);
    } else {
        tabs.prepend(cultureButton);
    }

    /* ================= SOURCE LINKS ================= */

    function sourceUrl(story) {
        return (
            "https://www.pexels.com/photo/" +
            story.slug +
            "-" +
            story.photo +
            "/"
        );
    }

    function sourceLink(story, title) {
        const link = node("a", "", title);

        link.href = sourceUrl(story);
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;
    }

    /* ================= SHARED SAVES ================= */

    function readCultureSaves() {
        try {
            const value = JSON.parse(
                localStorage.getItem(saveKey) || "[]"
            );

            return Array.isArray(value)
                ? value.filter(row => {
                    return (
                        row &&
                        typeof row.raw === "string"
                    );
                })
                : [];
        } catch {
            return [];
        }
    }

    const cultureIds = new Set(
        culturePhotos.map(photo => photo.id)
    );

    function importCultureSaves() {
        const saved = new Set(
            readCultureSaves().map(row => row.raw)
        );

        state.saves = [
            ...new Set([
                ...state.saves.filter(id => {
                    return !cultureIds.has(id);
                }),

                ...culturePhotos
                    .filter(photo => saved.has(photo.id))
                    .map(photo => photo.id)
            ])
        ];
    }

    function snapshot(photo) {
        const story = photo.cultureStory;

        return {
            kind: "photos",
            source: "culture",
            raw: photo.id,
            title: photo.title,
            image: photo.image,
            creator: null,

            description:
                `${story.photographer} · ` +
                `${story.location} · Culture`,

            href:
                "culture.html#photo=" +
                encodeURIComponent(photo.id),

            photographer: story.photographer,
            location: story.location,
            story: story.story,
            sourceUrl: sourceUrl(story)
        };
    }

    /*
       Save Culture items in the Culture storage key.
       This avoids duplicate entries in My Library.
    */
    const originalPersist = persist;

    persist = function() {
        const inMemorySaves = state.saves;
        let discoverySaved;

        try {
            state.saves = inMemorySaves.filter(id => {
                return !cultureIds.has(id);
            });

            discoverySaved = originalPersist();

        } finally {
            state.saves = inMemorySaves;
        }

        try {
            const next = readCultureSaves().filter(row => {
                return !cultureIds.has(row.raw);
            });

            next.push(
                ...culturePhotos
                    .filter(photo => {
                        return state.saves.includes(photo.id);
                    })
                    .map(snapshot)
            );

            localStorage.setItem(
                saveKey,
                JSON.stringify(next)
            );

            return discoverySaved;

        } catch {
            return false;
        }
    };

    /* ================= CULTURE PHOTOGRAPHER METADATA ================= */

    const originalPersonFor = personFor;

    personFor = function(photo) {
        const story = photo.cultureStory;

        if (!story) {
            return originalPersonFor(photo);
        }

        return {
            id: photo.creator,
            name: story.photographer,
            location: story.location,
            specialty: "Culture"
        };
    };

    /* ================= SAVE AND LIKE ACTIONS ================= */

    function toggleCultureSave(photo) {
        toggle(state.saves, photo.id);

        syncPhotoButtons(photo.id);

        saveAction(
            state.saves.includes(photo.id)
                ? "Culture photo saved."
                : "Culture photo removed from saved."
        );

        if (savedOnly) {
            render();
        }
    }

    function toggleCultureLike(photo) {
        toggle(state.likes, photo.id);

        syncPhotoButtons(photo.id);

        saveAction(
            "Like updated. This is a browser-only demo count."
        );
    }

    /* ================= CULTURE PHOTO CARDS ================= */

    const originalCreateCard = createCard;

    createCard = function(photo) {
        if (!photo.cultureStory) {
            return originalCreateCard(photo);
        }

        const story = photo.cultureStory;

        const article = node(
            "article",
            "discovery-card"
        );

        const visual = node(
            "div",
            "discovery-photo"
        );

        const open = button(
            "",
            "open-photo",
            () => openPhoto(photo.id)
        );

        open.dataset.photoId = photo.id;

        open.setAttribute(
            "aria-label",
            "Read " + photo.title
        );

        const img = picture(
            photo.image,
            story.alt
        );

        img.width = 800;
        img.height = 600;

        img.addEventListener(
            "error",
            () => {
                open.append(
                    node(
                        "span",
                        "image-failure",
                        "Image unavailable · Open for source and story"
                    )
                );
            },
            { once: true }
        );

        open.append(img);

        const save = button(
            "",
            "discovery-save",
            () => toggleCultureSave(photo)
        );

        save.dataset.save = photo.id;

        setPhotoButton(
            save,
            "save",
            photo
        );

        visual.append(
            open,
            save
        );

        const meta = node(
            "div",
            "discovery-meta"
        );

        const credit = sourceLink(
            story,
            story.photographer
        );

        credit.className = "creator-button";

        credit.title =
            "Photographer credit · original photo on Pexels";

        const like = button(
            "",
            "discovery-like",
            () => toggleCultureLike(photo)
        );

        like.dataset.like = photo.id;

        setPhotoButton(
            like,
            "like",
            photo
        );

        meta.append(
            credit,
            like
        );

        article.append(
            visual,
            meta
        );

        return article;
    };

    /* ================= CULTURE PHOTO PREVIEW ================= */

    const originalOpenPhoto = openPhoto;

    openPhoto = function(id, expandWork = false) {
        const photo = allPhotos.find(item => {
            return item.id === id;
        });

        if (!photo?.cultureStory) {
            return originalOpenPhoto(
                id,
                expandWork
            );
        }

        const story = photo.cultureStory;

        currentPhotoId = photo.id;

        openDialog(photo.title);

        $("siteDialogBody").append(
            picture(
                photo.image,
                story.alt,
                "dialog-photo"
            )
        );

        copy(
            "Culture · " +
            story.location +
            " · Photo: " +
            story.photographer
        );

        copy(story.story);

        const actions = node(
            "div",
            "dialog-controls"
        );

        const like = button(
            "",
            "",
            () => toggleCultureLike(photo)
        );

        like.dataset.like = photo.id;

        const save = button(
            "",
            "",
            () => toggleCultureSave(photo)
        );

        save.dataset.save = photo.id;

        setPhotoButton(
            like,
            "like",
            photo
        );

        setPhotoButton(
            save,
            "save",
            photo
        );

        const originalSource = sourceLink(
            story,
            "Photographer & original photo ↗"
        );

        originalSource.className =
            "discover-profile-link";

        const fullStory = node(
            "a",
            "discover-profile-link",
            "View on Culture page ↗"
        );

        fullStory.href =
            "culture.html#photo=" +
            encodeURIComponent(story.id);

        actions.append(
            like,
            save,
            originalSource,
            fullStory
        );

        $("siteDialogBody").append(actions);

        copy(
            "Snapx editorial context based on the linked photo " +
            "description. The credited source photographer is " +
            "not presented as a Snapx member. Likes are local " +
            "demonstration counts."
        );

        $("siteDialog").scrollTop = 0;
    };

    /* ================= SYNC SAVES ================= */

    importCultureSaves();

    window.addEventListener(
        "storage",
        event => {
            if (
                event.key !== saveKey &&
                event.key !== null
            ) {
                return;
            }

            importCultureSaves();

            render();

            culturePhotos.forEach(photo => {
                syncPhotoButtons(photo.id);
            });
        }
    );

    window.addEventListener(
        "pageshow",
        event => {
            if (!event.persisted) return;

            importCultureSaves();

            render();
        }
    );

    /* ================= INITIALISE DISCOVER ================= */

    render();
})();