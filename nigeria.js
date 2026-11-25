(() => {
    "use strict";

    /* ================= INTRODUCTION BUILDER ================= */

    function introduction(
        id,
        name,
        states,
        language,
        summary,
        refs,
        craft = null
    ) {
        return {
            id,
            name,
            states: states.split("|"),
            language,
            summary,
            refs: refs.split("|"),
            level: "introduction",

            topics: craft
                ? ["people", "craft"]
                : ["people"],

            chapters: [
                summary,
                null,
                craft
            ],

            festivals: null,
            belief: null
        };
    }

    /* ================= COMMUNITY COLLECTION ================= */

    const groups = [
        {
            id: "yoruba",
            name: "Yorùbá",

            states: [
                "Ekiti",
                "Lagos",
                "Ogun",
                "Ondo",
                "Osun",
                "Oyo",
                "Kwara",
                "Kogi"
            ],

            language: "Yorùbá and its varieties",

            festivals:
                "Osun-Osogbo; other festivals have local histories",

            refs: ["yoruba", "osun"],

            summary:
                "Town identities, living sacred landscapes and contemporary connections.",

            chapters: [
                "Yorùbá identity includes distinct towns and histories across southwestern Nigeria, neighbouring areas and wider diasporas. Ile-Ife holds an important place in accounts of origin. Oral traditions and the histories of particular kingdoms deserve attribution rather than one story presented as everyone’s experience.",

                "At Osun-Osogbo, an annual festival renews the relationship between the community and Ọ̀ṣun. This is one locally grounded tradition, not a label for every festival photograph taken in Lagos or southwestern Nigeria.",

                "The Osun-Osogbo grove brings shrines, sculpture and sacred landscape together. Its modern artistic interventions form part of a living place, not a frozen picture of the past. Other textile and architectural traditions require their own town, maker and source records."
            ],

            belief:
                "Ọ̀ṣun is honoured within Yorùbá religious traditions associated with the grove. Sacred sculptures have meanings beyond decoration. These traditions coexist with other beliefs; they should not be attributed to every Yorùbá person.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        {
            id: "hausa",
            name: "Hausa",

            states: [
                "Jigawa",
                "Kaduna",
                "Kano",
                "Katsina",
                "Kebbi",
                "Sokoto",
                "Zamfara"
            ],

            language: "Hausa",

            festivals:
                "Durbar in Kano; local calendars vary",

            refs: ["hausa", "durbar"],

            summary:
                "City histories, skilled makers and the living pageantry of Kano.",

            chapters: [
                "Hausa communities have longstanding connections with the cities and trading networks of northern Nigeria and neighbouring countries. Their histories involve distinct city-states, scholarship and exchange, rather than a single migration that explains every community. Origin traditions should be identified as oral accounts, not treated as a universal historical timeline.",

                "Durbar in Kano brings ceremonial horsemanship, clothing and music into public celebration. Its meaning is rooted in local institutions and the people who sustain them. This Kano example does not describe every northern community or every Durbar celebration.",

                "Textiles, embroidery and other specialized crafts are important parts of Hausa material culture. A maker’s work deserves its own attribution: a photograph taken in Kano establishes a location, but does not independently identify the maker’s ethnicity. Documenting a building also requires its own site history."
            ],

            belief:
                "Islam is important in many Hausa communities. Belief and practice should be described with local specificity; this profile does not assign a deity or sacred object to every Hausa person.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        {
            id: "igbo",
            name: "Igbo",

            states: [
                "Abia",
                "Anambra",
                "Ebonyi",
                "Enugu",
                "Imo",
                "Delta",
                "Rivers"
            ],

            language: "Igbo and its varieties",

            festivals:
                "New Yam / Iri Ji; Ijele occasions vary locally",

            refs: ["igbo", "ijele"],

            summary:
                "Community identities, expressive performance and knowledge passed on.",

            chapters: [
                "Igbo communities have diverse local histories and social institutions. Their presence is not limited to the five southeastern states. State filters provide browsing associations, not a claim that every resident shares an identity or that one origin narrative explains every community.",

                "Ijele is documented in communities in Anambra, where performances accompany particular celebrations and other occasions. New Yam traditions also require local accounts: dates, names and practices differ. Neither example should be used as a universal description of Igbo life.",

                "The making of Ijele combines visual design and performance knowledge. Clothing, craft and built spaces should be attributed to the specific place and maker where possible. A garment or regional photograph alone is not enough to establish someone’s ethnic identity."
            ],

            belief:
                "Sacred objects and masquerades must be interpreted in their own community contexts. This edition does not publish a catalogue of deities or claims about restricted rites without further sources.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        introduction(
            "alago",
            "Alago",
            "Nasarawa",
            "Alago",
            "A community within Nasarawa’s diverse cultural landscape.",
            "nasarawa"
        ),

        introduction(
            "anaang",
            "Anaang / Annang",
            "Akwa Ibom",
            "Anaang",
            "A community of Akwa Ibom with its own name, language and local identities.",
            "akwa"
        ),

        introduction(
            "bachama",
            "Bachama",
            "Adamawa",
            "Bachama",
            "A community associated with the Numan area of Adamawa.",
            "adamawa"
        ),

        introduction(
            "berom",
            "Berom",
            "Plateau",
            "Berom",
            "One of the communities of Plateau State; a starting point for exploring the region’s diversity.",
            "plateau"
        ),

        introduction(
            "bura",
            "Bura",
            "Borno|Adamawa",
            "Bura",
            "Communities represented in Borno and Adamawa, distinct from Kanuri communities.",
            "adamawa|bornoCommunities"
        ),

        introduction(
            "chamba",
            "Chamba",
            "Taraba|Adamawa",
            "Chamba languages",
            "Communities represented in Adamawa and the Benue valley; the name covers distinct language traditions.",
            "adamawa|fowler",
            "The Fowler Museum includes this community in its account of Benue valley arts. Its exhibition emphasizes exchanges between neighbouring makers and users rather than treating every object as exclusive to one identity."
        ),

        {
            id: "edo",
            name: "Edo / Benin",
            states: ["Edo"],
            language: "Edo",

            festivals:
                "Igue and other court/community observances",

            refs: ["edo", "brass"],

            summary:
                "Court art, skilled guilds and the histories held in material form.",

            chapters: [
                "The kingdom of Benin is associated with present-day Benin City in Nigeria, not the modern Republic of Benin. Edo identity and neighbouring communities should not be treated as interchangeable. Court history is one strand of a wider social history.",

                "Court and community observances connect authority, memory and public life. Their interpretation should come from the relevant custodians and documented accounts. This introduction does not provide a current event schedule or imply access to private ceremonies.",

                "Benin’s brass-casting guilds produced royal works, including commemorative heads and palace plaques. Coral-bead regalia communicates courtly authority. Objects often grouped as ‘Benin Bronzes’ need individual material, maker, provenance and historical records rather than a single generic caption."
            ],

            belief:
                "A commemorative royal head may have an altar context; it is not adequately explained by calling it decoration or simply an idol. Museum records and community knowledge should both inform the account.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        introduction(
            "efik",
            "Efik",
            "Cross River",
            "Efik",
            "A Cross River community whose history is connected with Old Calabar.",
            "efik"
        ),

        introduction(
            "eggon",
            "Eggon",
            "Nasarawa",
            "Eggon",
            "One of the communities represented in Nasarawa State.",
            "nasarawa"
        ),

        introduction(
            "esan",
            "Esan",
            "Edo",
            "Esan",
            "A community of Edo State, distinct from the Bini identity associated with Benin City.",
            "esan"
        ),

        introduction(
            "fulani",
            "Fulani / Fulɓe",
            "Adamawa|Bauchi|Gombe|Sokoto|Kano|Katsina|Kebbi|Jigawa|Zamfara|Kaduna|Taraba",
            "Fulfulde",
            "Communities across northern Nigeria, with identities and livelihoods that extend beyond pastoralism.",
            "northern"
        ),

        introduction(
            "gbagyi",
            "Gbagyi",
            "FCT Abuja|Niger|Kaduna|Nasarawa",
            "Gbagyi varieties",
            "A north-central community represented across Abuja and neighbouring states.",
            "northern"
        ),

        introduction(
            "gwandara",
            "Gwandara",
            "Nasarawa",
            "Gwandara",
            "A Nasarawa community with a distinct linguistic identity.",
            "nasarawa"
        ),

        introduction(
            "ibibio",
            "Ibibio",
            "Akwa Ibom",
            "Ibibio",
            "One of Akwa Ibom’s communities, distinct from neighbouring Anaang and Oro communities.",
            "akwa"
        ),

        introduction(
            "idoma",
            "Idoma",
            "Benue",
            "Idoma",
            "One of Benue’s communities, with its own language and local histories.",
            "benue"
        ),

        introduction(
            "igala",
            "Igala",
            "Kogi",
            "Igala",
            "A community connected with Idah and the histories of the Niger-Benue confluence.",
            "confluence"
        ),

        introduction(
            "ijaw",
            "Ijaw / Ijo",
            "Bayelsa|Delta|Rivers",
            "Ijaw languages",
            "Communities across the Niger Delta, whose histories are distinct within a wider regional identity.",
            "national"
        ),

        introduction(
            "isoko",
            "Isoko",
            "Delta",
            "Isoko",
            "A distinct community within Delta State’s multilingual landscape.",
            "delta"
        ),

        introduction(
            "itsekiri",
            "Itsekiri",
            "Delta",
            "Itsekiri",
            "A Delta community associated with Warri and the western Niger Delta.",
            "national"
        ),

        introduction(
            "jukun",
            "Jukun",
            "Taraba",
            "Jukun languages",
            "Communities associated with the Benue valley and Taraba, represented in regional art histories.",
            "fowler",
            "The Fowler Museum includes this community in its account of Benue valley arts. Its exhibition emphasizes exchanges between neighbouring makers and users rather than treating every object as exclusive to one identity."
        ),

        {
            id: "kanuri",
            name: "Kanuri",

            states: [
                "Borno",
                "Yobe"
            ],

            language: "Kanuri",

            festivals:
                "Community-specific calendar; detailed coverage forthcoming",

            refs: ["kanuri", "borno"],

            summary:
                "Language, memory and connections across the Lake Chad region.",

            chapters: [
                "Kanuri histories are connected with the Lake Chad region and the history of Kanem-Borno. Present-day Borno and Yobe are useful entry points, not the boundaries of Kanuri identity. The region includes many other communities, and historical state formation should not be confused with one uniform origin story.",

                "Living heritage includes language, scholarship and community gatherings. This starter chapter does not publish an unverified festival calendar. Future accounts should identify the occasion, participating community and date rather than label an unrelated northern celebration as Kanuri.",

                "Clothing, domestic objects and buildings can tell stories of exchange and continuity. This edition has no specifically attributed Kanuri craft or architectural photograph. Named examples will be added with maker or site attribution instead of substituting imagery from another community."
            ],

            belief:
                "Islamic scholarship is part of the region’s history. Sacred practices and community identities should be documented through specific sources and contributors, not inferred from clothing or location.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        introduction(
            "mada",
            "Mada",
            "Nasarawa",
            "Mada",
            "One of the communities recorded in Nasarawa State.",
            "nasarawa"
        ),

        introduction(
            "migili",
            "Migili",
            "Nasarawa",
            "Migili",
            "A community recorded in Nasarawa; names and spellings vary between sources.",
            "nasarawa"
        ),

        introduction(
            "mumuye",
            "Mumuye",
            "Taraba|Adamawa",
            "Mumuye varieties",
            "Communities represented in Adamawa and in the artistic histories of the Benue valley.",
            "adamawa|fowler",
            "The Fowler Museum includes this community in its account of Benue valley arts. Its exhibition emphasizes exchanges between neighbouring makers and users rather than treating every object as exclusive to one identity."
        ),

        introduction(
            "ngas",
            "Ngas",
            "Plateau",
            "Ngas",
            "A Plateau community, also referred to as Angas in some literature.",
            "plateau"
        ),

        introduction(
            "nupe",
            "Nupe",
            "Niger|Kwara",
            "Nupe",
            "Communities of the Niger basin, connected to the histories of the Niger-Benue region.",
            "confluence"
        ),

        introduction(
            "ogoni",
            "Ogoni",
            "Rivers",
            "Ogoni languages",
            "Communities of Rivers State whose histories connect identity, land and environmental rights.",
            "ogoni"
        ),

        introduction(
            "oron",
            "Oro / Oron",
            "Akwa Ibom",
            "Oro",
            "A community represented in the coastal areas of Akwa Ibom.",
            "akwa"
        ),

        introduction(
            "shuwa",
            "Shuwa Arabs",
            "Borno",
            "Shuwa Arabic",
            "Arabic-speaking communities represented in Borno and the wider Lake Chad region.",
            "bornoCommunities"
        ),

        {
            id: "sukur",
            name: "Sukur",
            states: ["Adamawa"],
            language: "Sukur",

            summary:
                "A community whose landscape connects stone architecture, terraced farming and iron-working history.",

            refs: ["sukur"],
            level: "documentary",

            topics: [
                "people",
                "architecture",
                "craft",
                "beliefs"
            ],

            chapters: [
                "Sukur is a hilltop community in Adamawa. Its cultural landscape preserves evidence of settlement, political institutions, farming and an earlier iron industry.",

                "UNESCO describes a continuing relationship between community life and the spiritual meanings of the landscape. This entry does not provide a current festival timetable.",

                "The Hidi’s palace, dry-stone walls, paved routes and terraced fields form a connected built landscape. The remains of iron-smelting furnaces record another part of its material history."
            ],

            festivals:
                "Community observances; no current calendar supplied",

            belief:
                "Sacred features are part of the landscape described by UNESCO. Their significance should be understood in the context of the people who care for them."
        },

        introduction(
            "tarok",
            "Tarok",
            "Plateau",
            "Tarok",
            "A Plateau community with connections to the Langtang area.",
            "plateau"
        ),

        {
            id: "tiv",
            name: "Tiv",

            states: [
                "Benue",
                "Taraba",
                "Nasarawa"
            ],

            language: "Tiv",

            festivals:
                "Kwagh-Hir performances; occasions vary",

            refs: ["tiv", "kwagh"],

            summary:
                "Storytelling, performance and the work of making memory visible.",

            chapters: [
                "Tiv communities are associated especially with the Benue region and neighbouring areas. Accounts of origin and movement are part of a wider history of settlement and kinship. Oral narratives and historical interpretations should be presented with their sources rather than reduced to a single agreed migration route.",

                "Kwagh-Hir combines puppetry, masquerade, music, poetry and dance. Its stories interpret social experience through performance. UNESCO describes it as a form connected to Tiv life; it should not be flattened into a generic festival shared by every community in a state.",

                "The crafted figures and performance objects used in Kwagh-Hir demonstrate how making and storytelling can work together. Makers, performers and custodians contribute different knowledge. Photographs should distinguish a performance object from a sacred object rather than assuming the two are interchangeable."
            ],

            belief:
                "Religious affiliations and practices vary. A masquerade image is not, by itself, evidence that an object is a deity or an idol. Interpretation needs the relevant community’s account.",

            level: "documentary",

            topics: [
                "people",
                "festivals",
                "craft",
                "beliefs"
            ]
        },

        introduction(
            "urhobo",
            "Urhobo",
            "Delta",
            "Urhobo",
            "One of the communities represented in Delta State’s cultural and linguistic landscape.",
            "delta"
        )
    ];

    /* ================= SOURCES ================= */

    const sources = {
        hausa: [
            "Yale eHRAF · Hausa",
            "https://ehrafworldcultures.yale.edu/cultures/ms12/summary"
        ],

        durbar: [
            "UNESCO · Durbar in Kano",
            "https://ich.unesco.org/en/RL/durbar-in-kano-01895"
        ],

        kanuri: [
            "Yale eHRAF · Kanuri",
            "https://ehrafworldcultures.yale.edu/cultures/ms14/summary"
        ],

        borno: [
            "Borno State Government · About Borno",
            "https://bornostate.gov.ng/about"
        ],

        tiv: [
            "Yale eHRAF · Tiv",
            "https://ehrafworldcultures.yale.edu/cultures/ff57/description"
        ],

        kwagh: [
            "UNESCO · Kwagh-Hir theatrical performance",
            "https://ich.unesco.org/en/RL/kwagh-hir-theatrical-performance-00683"
        ],

        yoruba: [
            "Yale eHRAF · Yoruba",
            "https://ehrafworldcultures.yale.edu/cultures/ff62/summary"
        ],

        osun: [
            "UNESCO · Osun-Osogbo Sacred Grove",
            "https://whc.unesco.org/en/list/1118/"
        ],

        igbo: [
            "Yale eHRAF · Igbo",
            "https://ehrafworldcultures.yale.edu/cultures/ff26/summary"
        ],

        ijele: [
            "UNESCO · Ijele masquerade",
            "https://ich.unesco.org/en/RL/ijele-masquerade-00194"
        ],

        edo: [
            "Pitt Rivers Museum · The Kingdom of Benin",
            "https://prm.web.ox.ac.uk/kingdom-benin"
        ],

        brass: [
            "The Met · Head of an ọ́bà",
            "https://www.metmuseum.org/art/collection/search/310766"
        ],

        national: [
            "National Library of Nigeria · People of Nigeria",
            "https://nigeriareposit.nln.gov.ng/items/88420f2d-042a-4879-96a9-28b44c07e8a9"
        ],

        benue: [
            "Benue State Government · About Benue",
            "https://benuestate.gov.ng/about-benue-state/"
        ],

        confluence: [
            "UC eScholarship · Niger-Benue communities",
            "https://escholarship.org/uc/item/99c4w9qn"
        ],

        northern: [
            "Minority Rights Group · Nigeria",
            "https://minorityrights.org/country/nigeria/"
        ],

        delta: [
            "Delta State Government · Industrial policy",
            "https://tradeandinvestment.deltastate.gov.ng/wp-content/uploads/2025/07/DELTA-STATE-INDUSTRIAL-POLICY-2025-UPDATED-JULY-5.pdf"
        ],

        akwa: [
            "Presidency · Akwa Ibom community profile",
            "https://communityengagementss.presidency.gov.ng/portfolio/akwa-ibom/"
        ],

        esan: [
            "Edo State Government · About Edo",
            "https://edostate.gov.ng/Edo/"
        ],

        ogoni: [
            "Minority Rights Group · Ogoni and the Niger Delta",
            "https://minorityrights.org/resources/trends2023-ogoni/"
        ],

        plateau: [
            "EUAA · Communities of Plateau",
            "https://dip-aws.euaa.europa.eu/nigeria-security-situation/217-plateau"
        ],

        nasarawa: [
            "ACReSAL · Nasarawa",
            "https://acresal.gov.ng/?states=nasarawa"
        ],

        fowler: [
            "Fowler Museum · Arts of the Benue River Valley",
            "https://fowler.ucla.edu/exhibitions/central-nigeria-unmasked-arts-of-the-benue-river-valley/"
        ],

        adamawa: [
            "Adamawa State Government · History and languages",
            "https://adamawastate.gov.ng/history/"
        ],

        bornoCommunities: [
            "EUAA · Communities of Borno",
            "https://dip-aws.euaa.europa.eu/nigeria-security-situation/223-borno"
        ],

        sukur: [
            "UNESCO · Sukur Cultural Landscape",
            "https://whc.unesco.org/en/list/938/"
        ],

        efik: [
            "National Library of Nigeria · Some Nigerian peoples",
            "https://nigeriareposit.nln.gov.ng/items/68f3273e-30d4-43cc-9634-23f3912f3cb4"
        ]
    };

    /* ================= SETTINGS ================= */

    const $ = id => document.getElementById(id);

    const zones = {
        "North-West": [
            "Jigawa", "Kaduna", "Kano", "Katsina",
            "Kebbi", "Sokoto", "Zamfara"
        ],

        "North-East": [
            "Adamawa", "Bauchi", "Borno",
            "Gombe", "Taraba", "Yobe"
        ],

        "North-Central": [
            "Benue", "Kogi", "Kwara", "Nasarawa",
            "Niger", "Plateau", "FCT Abuja"
        ],

        "South-West": [
            "Ekiti", "Lagos", "Ogun",
            "Ondo", "Osun", "Oyo"
        ],

        "South-East": [
            "Abia", "Anambra", "Ebonyi",
            "Enugu", "Imo"
        ],

        "South-South": [
            "Akwa Ibom", "Bayelsa", "Cross River",
            "Delta", "Edo", "Rivers"
        ]
    };

    const categoryLabels = {
        people: "People & Ethnic Groups",
        festivals: "Festivals & Traditions",
        architecture: "Historic Places & Architecture",
        craft: "Dress, Art & Craft",
        everyday: "Everyday Life",
        beliefs: "Beliefs & Sacred Traditions"
    };

    const featuredIds = [
        "yoruba",
        "hausa",
        "igbo"
    ];

    const allStates = Object.values(zones).flat();

    function zoneOf(state) {
        return Object.keys(zones).find(zone => {
            return zones[zone].includes(state);
        });
    }

    function normalize(value) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    /* ================= DOM HELPERS ================= */

    function node(tag, className = "", text) {
        const item = document.createElement(tag);

        if (className) {
            item.className = className;
        }

        if (text !== undefined) {
            item.textContent = text;
        }

        return item;
    }

    function anchor(text, href, className = "") {
        const item = node("a", className, text);
        item.href = href;

        return item;
    }

    function httpsUrl(value) {
        try {
            const url = new URL(value);

            return url.protocol === "https:"
                ? url.href
                : "";
        } catch {
            return "";
        }
    }

    function notify(message) {
        $("notice").textContent = message;

        clearTimeout(notify.timer);

        notify.timer = setTimeout(() => {
            $("notice").textContent = "";
        }, 5000);
    }

    /* ================= CULTURE PHOTOGRAPHS ================= */

    function photoState(photo) {
        if (allStates.includes(photo.state)) {
            return photo.state;
        }

        const location = photo.location || "";

        if (/\b(abuja|fct)\b/i.test(location)) {
            return "FCT Abuja";
        }

        return allStates.find(state => {
            const pattern = new RegExp(
                `\\b${state}\\b`,
                "i"
            );

            return pattern.test(location);
        }) || "";
    }

    const rawPhotos = Array.isArray(window.snapxCultureCatalog)
        ? window.snapxCultureCatalog
        : [];

    const seenPhotos = new Set();

    const photos = rawPhotos
        .filter(photo => {
            if (
                !photo ||
                typeof photo.id !== "string" ||
                seenPhotos.has(photo.id)
            ) {
                return false;
            }

            seenPhotos.add(photo.id);

            return true;
        })

        .map(photo => ({
            ...photo,

            state: photoState(photo),

            groupIds: Array.isArray(photo.groupIds)
                ? photo.groupIds.filter(id => {
                    return typeof id === "string";
                })
                : [],

            zones: Array.isArray(photo.zones)
                ? photo.zones.filter(zone => {
                    return Object.hasOwn(zones, zone);
                })
                : [],

            image:
                httpsUrl(photo.image) ||
                (
                    /^\d+$/.test(String(photo.photo))
                        ? `https://images.pexels.com/photos/${photo.photo}/pexels-photo-${photo.photo}.jpeg?auto=compress&cs=tinysrgb&w=1000`
                        : ""
                )
        }));

    function photoById(id) {
        return photos.find(photo => {
            return photo.id === id;
        });
    }

    function photoSource(photo) {
        const suppliedUrl = httpsUrl(photo.sourceUrl);

        if (suppliedUrl) {
            return suppliedUrl;
        }

        if (/^\d+$/.test(String(photo.photo))) {
            return (
                "https://www.pexels.com/photo/" +
                photo.photo +
                "/"
            );
        }

        return "";
    }

    const photoCategory = {
        places: "everyday",
        traditions: "festivals",
        craft: "craft",
        food: "everyday",
        fashion: "craft"
    };

    /* ================= STORY RECORDS ================= */

    const communityStories = groups.map(group => ({
        ...group,
        kind: "group",
        title: group.name
    }));

    const visualStories = photos.map(photo => ({
        id: "photo-" + photo.id,
        title: photo.title || "Culture photograph",
        kind: "photo",

        states: photo.state
            ? [photo.state]
            : [],

        topics: [
            photoCategory[photo.category] || "everyday"
        ],

        summary:
            photo.story ||
            "A photograph from the Snapx Culture catalogue.",

        photoId: photo.id
    }));

    visualStories.unshift({
        id: "osun-grove",
        kind: "place",

        title:
            "Osun-Osogbo: a living sacred landscape",

        states: ["Osun"],

        topics: [
            "architecture",
            "beliefs",
            "festivals"
        ],

        refs: ["osun"],

        summary:
            "River, shrines and sculpture in a place of continuing worship.",

        text:
            "The Osun-Osogbo Sacred Grove is a living religious landscape on the edge of Osogbo. Shrines and sculpture honour Ọ̀ṣun and other deities. Worship and an annual festival connect the place with community life. UNESCO records the contribution of modern artists to the grove’s renewal."
    });

    const stories = [
        ...communityStories,
        ...visualStories
    ];

    function storyById(id) {
        return stories.find(story => {
            return story.id === id;
        });
    }

    /* ================= FILTER STATE ================= */

    const filters = {
        zone: "all",
        state: "all",
        category: "all",
        q: ""
    };

    let draft = { ...filters };
    let browserStep = 1;
    let readerId = "";
    let lastCardId = "";

    /* ================= URL FILTERS ================= */

    function readFilters() {
        const params = new URL(
            location.href
        ).searchParams;

        filters.zone = Object.hasOwn(
            zones,
            params.get("zone")
        )
            ? params.get("zone")
            : "all";

        const state = params.get("state");

        const validState =
            allStates.includes(state) &&
            (
                filters.zone === "all" ||
                zones[filters.zone].includes(state)
            );

        filters.state = validState
            ? state
            : "all";

        filters.category = Object.hasOwn(
            categoryLabels,
            params.get("category")
        )
            ? params.get("category")
            : "all";

        filters.q = (
            params.get("q") || ""
        ).slice(0, 200);

        $("storySearch").value = filters.q;
    }

    function writeFilters() {
        const url = new URL(location.href);

        for (const key of [
            "zone",
            "state",
            "category",
            "q"
        ]) {
            if (
                filters[key] &&
                filters[key] !== "all"
            ) {
                url.searchParams.set(
                    key,
                    filters[key]
                );
            } else {
                url.searchParams.delete(key);
            }
        }

        try {
            history.replaceState(
                null,
                "",
                url
            );
        } catch {
            // Some local-file environments restrict URL updates.
        }
    }

    function trail(value) {
        return [
            value.zone === "all"
                ? "All Groups"
                : value.zone,

            value.state === "all"
                ? "All States / FCT"
                : value.state,

            value.category === "all"
                ? "All Stories"
                : categoryLabels[value.category]
        ].join(" / ");
    }

    function matches(story) {
        const zoneMatch =
            filters.zone === "all" ||
            story.states.some(state => {
                return zoneOf(state) === filters.zone;
            });

        const stateMatch =
            filters.state === "all" ||
            story.states.includes(filters.state);

        const categoryMatch =
            filters.category === "all" ||
            story.topics.includes(filters.category);

        const searchText = normalize(
            [
                story.title,
                story.summary,
                story.language,
                story.festivals,
                ...story.states,

                ...story.topics.map(key => {
                    return categoryLabels[key];
                }),

                ...(story.chapters || [])
            ].join(" ")
        );

        return (
            zoneMatch &&
            stateMatch &&
            categoryMatch &&
            searchText.includes(
                normalize(filters.q)
            )
        );
    }

    /* ================= STORY LINKS ================= */

    function storyHash(id, chapter) {
        const params = new URLSearchParams({
            story: id
        });

        if (chapter) {
            params.set("chapter", chapter);
        }

        return "#" + params.toString();
    }

    /* ================= COVER HELPER ================= */

    function cover(
        title,
        photo,
        badge,
        color = "#244b37"
    ) {
        const box = node(
            "div",
            "card-cover"
        );

        box.style.setProperty(
            "--card-color",
            color
        );

        box.append(
            node(
                "span",
                "cover-name",
                title
            )
        );

        if (photo?.image) {
            const img = node("img");

            img.src = photo.image;

            img.alt =
                photo.alt ||
                photo.title ||
                title;

            img.loading = "lazy";
            img.decoding = "async";

            img.addEventListener(
                "error",
                () => img.remove(),
                { once: true }
            );

            box.append(img);
        }

        box.append(
            node(
                "span",
                "card-badge",
                badge
            )
        );

        return box;
    }

    /* ================= CARDS ================= */

    function card(story) {
        if (
    story.kind === "group" &&
    window.snapxNigeriaCardPhotos
) {
    return window.snapxNigeriaCardPhotos.createCard(
        story,
        storyHash(story.id)
    );
}
        const item = node(
            "article",
            "story-card"
        );

        /*
         * Community cover photographs require an explicit
         * group tag. Regional matches appear in Field Notes.
         */

        const photo = story.kind === "photo"
            ? photoById(story.photoId)
            : story.kind === "group"
                ? photos.find(photo => {
                    return photo.groupIds.includes(
                        story.id
                    );
                })
                : null;

        const badge = featuredIds.includes(story.id)
            ? "FEATURED COMMUNITY"
            : story.kind === "group"
                ? "COMMUNITY PROFILE"
                : story.kind === "photo"
                    ? "PHOTO STORY"
                    : "HERITAGE & HISTORY";

        const colors = [
            "#244b37",
            "#514327",
            "#304b50",
            "#514333"
        ];

        const index = Math.max(
            0,

            communityStories.findIndex(group => {
                return group.id === story.id;
            })
        );

        item.append(
            cover(
                story.title,
                photo,
                badge,
                colors[index % colors.length]
            )
        );

        const body = node(
            "div",
            "card-body"
        );

        const states = story.states.length > 3
            ? (
                story.states.slice(0, 3).join(" · ") +
                ` +${story.states.length - 3}`
            )
            : story.states.join(" · ");

        body.append(
            node(
                "p",
                "card-meta",
                states ||
                "Nigeria · locality not supplied"
            ),

            node(
                "h3",
                "",
                story.title
            ),

            node(
                "p",
                "card-summary",
                story.summary
            )
        );

        if (photo) {
            body.append(
                node(
                    "p",
                    "card-credit",

                    `Photo: ${
                        photo.photographer ||
                        "See source credit"
                    } · ${
                        photo.location ||
                        "Nigeria"
                    }`
                )
            );
        }

        const a = anchor(
            story.kind === "group"
                ? "Explore this community"
                : "Read the story",

            storyHash(story.id),
            "story-link"
        );

        a.dataset.storyId = story.id;

        body.append(a);
        item.append(body);

        return item;
    }

    /* ================= MAIN RENDERER ================= */

    function render() {
        const communities =
            communityStories.filter(matches);

        const featured = featuredIds
            .map(id => {
                return communities.find(group => {
                    return group.id === id;
                });
            })
            .filter(Boolean);

        const more = communities.filter(group => {
            return !featuredIds.includes(group.id);
        });

        const visuals =
            visualStories.filter(matches);

        $("featuredGrid").replaceChildren(
            ...featured.map(card)
        );

        $("communityGrid").replaceChildren(
            ...more.map(card)
        );

        $("photoGrid").replaceChildren(
            ...visuals.map(card)
        );

        $("featuredSection").hidden =
            !featured.length;

        $("communitiesSection").hidden =
            !more.length;

        $("photosSection").hidden =
            !visuals.length;

        $("emptyState").hidden =
            communities.length + visuals.length > 0;

        $("communityCount").textContent =
            `${more.length} ` +
            (
                more.length === 1
                    ? "community"
                    : "communities"
            );

        $("photoCount").textContent =
            `${visuals.length} ` +
            (
                visuals.length === 1
                    ? "story"
                    : "stories"
            );

        $("resultStatus").textContent =
            `${communities.length} ` +
            (
                communities.length === 1
                    ? "community"
                    : "communities"
            ) +
            ` · ${visuals.length} visual ` +
            (
                visuals.length === 1
                    ? "story"
                    : "stories"
            );

        $("activeTrail").textContent =
            trail(filters);
    }

    function resetFilters() {
        Object.assign(filters, {
            zone: "all",
            state: "all",
            category: "all",
            q: ""
        });

        $("storySearch").value = "";

        writeFilters();
        render();
    }

    /* ================= BRANCHING MENU ================= */

    function options(
        container,
        values,
        selected,
        select,
        hasNext
    ) {
        const buttons = values.map(
            ([value, label]) => {
                const button = node(
                    "button",
                    "",
                    label
                );

                button.type = "button";

                button.setAttribute(
                    "aria-pressed",
                    String(value === selected)
                );

                if (hasNext) {
                    button.setAttribute(
                        "aria-label",
                        `${label}, open next level`
                    );
                }

                button.onclick = () => {
                    select(value);
                };

                return button;
            }
        );

        container.replaceChildren(...buttons);
    }

    function renderBrowser() {
        $("branchColumns").dataset.step =
            String(browserStep);

        $("stateBranch").hidden =
            draft.zone === "all" ||
            browserStep < 2;

        $("categoryBranch").hidden =
            browserStep < 3;

        $("browserBack").hidden =
            browserStep === 1;

        $("stateHeading").textContent =
            draft.zone === "all"
                ? "Choose a state"
                : `States in ${draft.zone}`;

        $("browserTrail").textContent =
            trail(draft);

        options(
            $("zoneOptions"),

            [
                ["all", "All Groups"],

                ...Object.keys(zones).map(zone => [
                    zone,
                    zone
                ])
            ],

            draft.zone,

            value => {
                draft.zone = value;
                draft.state = "all";
                draft.category = "all";

                browserStep = value === "all"
                    ? 3
                    : 2;

                renderBrowser();

                $(
                    browserStep === 2
                        ? "stateHeading"
                        : "categoryHeading"
                ).focus();
            },

            true
        );

        const states = draft.zone === "all"
            ? []
            : zones[draft.zone];

        options(
            $("stateOptions"),

            [
                ["all", "All States / FCT"],

                ...states.map(state => [
                    state,
                    state
                ])
            ],

            draft.state,

            value => {
                draft.state = value;
                draft.category = "all";
                browserStep = 3;

                renderBrowser();

                $("categoryHeading").focus();
            },

            true
        );

        options(
            $("categoryOptions"),

            [
                ["all", "All Stories"],
                ...Object.entries(categoryLabels)
            ],

            draft.category,

            value => {
                draft.category = value;

                Object.assign(filters, draft);

                writeFilters();
                render();

                $("nigeriaBrowser").close();
            },

            false
        );
    }

    function openDialog(id) {
        const dialog = $(id);

        if (!dialog.open) {
            dialog.showModal();
        }
    }

    $("browseNigeria").onclick = () => {
        draft = { ...filters };
        browserStep = 1;

        renderBrowser();
        openDialog("nigeriaBrowser");

        $("browseNigeria").setAttribute(
            "aria-expanded",
            "true"
        );

        $("zoneHeading").focus();
    };

    $("closeBrowser").onclick = () => {
        $("nigeriaBrowser").close();
    };

    $("browserBack").onclick = () => {
        browserStep =
            browserStep === 3 &&
            draft.zone !== "all"
                ? 2
                : 1;

        renderBrowser();

        $(
            browserStep === 2
                ? "stateHeading"
                : "zoneHeading"
        ).focus();
    };

    $("nigeriaBrowser").addEventListener(
        "close",
        () => {
            $("browseNigeria").setAttribute(
                "aria-expanded",
                "false"
            );

            $("browseNigeria").focus();
        }
    );

    /* ================= SOURCES ================= */

    function sourceSection(keys) {
        const section = node(
            "section",
            "chapter"
        );

        section.append(
            node(
                "h2",
                "",
                "Sources & further reading"
            )
        );

        const list = node(
            "ul",
            "sources"
        );

        [...new Set(keys || [])].forEach(key => {
            const source = sources[key];

            if (
                !source ||
                !httpsUrl(source[1])
            ) {
                return;
            }

            const li = node("li");

            li.append(
                anchor(
                    source[0],
                    source[1]
                )
            );

            list.append(li);
        });

        section.append(
            list,

            node(
                "p",
                "reader-intro-label",
                "State associations are non-exclusive. Introductions are not a complete account of any community."
            )
        );

        return section;
    }

    /* ================= PHOTO FIGURES ================= */

    function photoFigure(photo) {
        const figure = node(
            "figure",
            "reader-banner"
        );

        figure.append(
            cover(
                photo.title,
                photo,
                "SOURCE PHOTOGRAPH"
            )
        );

        const caption = node(
            "figcaption",
            "",

            `${
                photo.photographer ||
                "See original source"
            } · ${
                photo.location ||
                "Location not supplied"
            }. `
        );

        const url = photoSource(photo);

        if (url) {
            caption.append(
                anchor(
                    "Original photograph and usage terms",
                    url
                )
            );
        }

        figure.append(caption);

        return figure;
    }

    /* ================= VISUAL FIELD NOTES ================= */

    function fieldNotes(group) {
        const section = node(
            "section",
            "chapter field-notes"
        );

        section.id = "chapter-4";

        section.append(
            node(
                "h2",
                "",
                "Chapter 4: Visual Field Notes"
            )
        );

        const direct = photos.filter(photo => {
            return photo.groupIds.includes(
                group.id
            );
        });

        section.append(
            node(
                "p",
                "",

                direct.length
                    ? "Photographs explicitly tagged to this community."
                    : "Group-specific photographs have not been added to this catalogue yet."
            )
        );

        function photoGrid(rows) {
            const grid = node(
                "div",
                "card-grid"
            );

            grid.append(
                ...rows.map(photo => {
                    return card(
                        storyById(
                            "photo-" + photo.id
                        )
                    );
                })
            );

            return grid;
        }

        if (direct.length) {
            section.append(
                photoGrid(direct)
            );
        }

        const regional = photos.filter(photo => {
            if (direct.includes(photo)) {
                return false;
            }

            const stateMatch =
                group.states.includes(photo.state);

            const zoneMatch =
                photo.zones.some(zone => {
                    return group.states.some(state => {
                        return zoneOf(state) === zone;
                    });
                });

            return stateMatch || zoneMatch;
        });

        section.append(
            node(
                "h3",
                "",
                "Regional context"
            ),

            node(
                "p",
                "context-note",
                "These photographs share a documented location with this profile. Location does not establish ethnic identity or identify a festival. Capture dates are not inferred."
            )
        );

        if (regional.length) {
            section.append(
                photoGrid(regional)
            );
        } else {
            section.append(
                node(
                    "p",
                    "",
                    "There are no matching regional photographs in the current catalogue."
                )
            );
        }

        return section;
    }

    /* ================= CHAPTER NAVIGATION ================= */

    function chapterNavigation(story) {
        const titles = [
            "Origins & Identity",
            "Living Traditions & Festivals",
            "Dress, Craft & Architecture",
            "Visual Field Notes"
        ];

        const nav = node(
            "nav",
            "chapter-nav"
        );

        nav.setAttribute(
            "aria-label",
            "Documentary chapters"
        );

        titles.forEach((title, index) => {
            nav.append(
                anchor(
                    `${index + 1}. ${title}`,

                    storyHash(
                        story.id,
                        index + 1
                    )
                )
            );
        });

        return nav;
    }

    /* ================= READER BUILDER ================= */

    function buildReader(story) {
        const reader = $("reader");

        reader.replaceChildren();

        const toolbar = node(
            "div",
            "reader-toolbar"
        );

        toolbar.append(
            anchor(
                "Back to Nigeria",
                "#"
            )
        );

        const share = node(
            "button",
            "quiet-button",
            "Copy story link"
        );

        share.type = "button";

        share.onclick = async () => {
            try {
                await navigator.clipboard.writeText(
                    location.href
                );

                notify("Story link copied.");
            } catch {
                let input = reader.querySelector(
                    ".share-fallback"
                );

                if (!input) {
                    input = node(
                        "input",
                        "share-fallback"
                    );

                    input.readOnly = true;

                    input.setAttribute(
                        "aria-label",
                        "Story link to copy"
                    );

                    toolbar.after(input);
                }

                input.value = location.href;
                input.focus();
                input.select();

                notify(
                    "Select and copy the link."
                );
            }
        };

        toolbar.append(share);

        reader.append(
            toolbar,

            node(
                "p",
                "eyebrow",
                story.states.join(" / ") ||
                "NIGERIA"
            )
        );

        const h1 = node(
            "h1",
            "",
            story.title
        );

        h1.tabIndex = -1;

        reader.append(
            h1,

            node(
                "p",
                "reader-lead",
                story.summary
            )
        );

        if (story.kind === "group") {
            reader.append(
                node(
                    "p",
                    "reader-intro-label",

                    story.level === "introduction"
                        ? "Community introduction · Extended chapters are being developed."
                        : "Starter documentary · Four chapters"
                )
            );

            const photo = photos.find(photo => {
                return photo.groupIds.includes(
                    story.id
                );
            });

            if (photo) {
                reader.append(
                    photoFigure(photo)
                );
            } else {
                const banner = node(
                    "div",
                    "reader-banner"
                );

                banner.append(
                    cover(
                        story.title,
                        null,
                        "COMMUNITY PROFILE"
                    )
                );

                reader.append(banner);
            }

            const facts = node(
                "dl",
                "facts"
            );

            const factsData = [
                [
                    "Region",

                    [
                        ...new Set(
                            story.states.map(zoneOf)
                        )
                    ].join(" · ")
                ],

                [
                    "States represented",
                    story.states.join(", ")
                ],

                [
                    "Language",
                    story.language
                ],

                [
                    "Notable festivals / performance",

                    story.festivals ||
                    "Not yet documented in this profile"
                ]
            ];

            factsData.forEach(([title, value]) => {
                const pair = node("div");

                pair.append(
                    node("dt", "", title),
                    node("dd", "", value)
                );

                facts.append(pair);
            });

            reader.append(
                facts,
                chapterNavigation(story)
            );

            const titles = [
                "Origins & Identity",
                "Living Traditions & Festivals",
                "Dress, Craft & Architecture"
            ];

            story.chapters.forEach((text, index) => {
                const section = node(
                    "section",
                    "chapter"
                );

                section.id =
                    "chapter-" + (index + 1);

                section.append(
                    node(
                        "h2",
                        "",
                        `Chapter ${index + 1}: ${titles[index]}`
                    ),

                    node(
                        "p",
                        "",

                        text ||
                        "A dedicated, sourced account is still being developed for this chapter."
                    )
                );

                if (
                    index === 2 &&
                    story.belief
                ) {
                    section.append(
                        node(
                            "h3",
                            "",
                            "Beliefs & Sacred Traditions"
                        ),

                        node(
                            "p",
                            "",
                            story.belief
                        )
                    );
                }

                reader.append(section);
            });

            reader.append(
                fieldNotes(story),
                sourceSection(story.refs)
            );

        } else if (story.kind === "photo") {
            const photo = photoById(
                story.photoId
            );

            reader.append(
                photoFigure(photo)
            );

            const section = node(
                "section",
                "chapter"
            );

            section.append(
                node(
                    "h2",
                    "",
                    "Behind the photograph"
                ),

                node(
                    "p",
                    "",
                    photo.story || story.summary
                ),

                node(
                    "p",
                    "context-note",
                    "This photograph is not presented as an archival image. No capture date or ethnic identity is assumed."
                ),

                anchor(
                    "View in the Culture gallery",

                    "culture.html#photo=" +
                    encodeURIComponent(photo.id)
                )
            );

            reader.append(section);

        } else {
            const section = node(
                "section",
                "chapter"
            );

            section.append(
                node(
                    "h2",
                    "",
                    "Place, community and memory"
                ),

                node(
                    "p",
                    "",
                    story.text
                )
            );

            reader.append(
                section,
                sourceSection(story.refs)
            );
        }

        return h1;
    }

    /* ================= ROUTING ================= */

    function route() {
        const params = new URLSearchParams(
            location.hash.slice(1)
        );

        const story = storyById(
            params.get("story")
        );

        if (!story) {
            const returning = Boolean(readerId);

            readerId = "";

            $("reader").hidden = true;
            $("browseView").hidden = false;

            document.title = "Nigeria | Snapx";

            if (params.has("story")) {
                notify(
                    "This story is not available in this edition."
                );
            }

            if (returning) {
                [
                    ...document.querySelectorAll(
                        "[data-story-id]"
                    )
                ]
                    .find(a => {
                        return (
                            a.dataset.storyId ===
                            lastCardId
                        );
                    })
                    ?.focus({
                        preventScroll: false
                    });
            }

            return;
        }

        $("browseView").hidden = true;
        $("reader").hidden = false;

        document.title =
            `${story.title} | Snapx Nigeria`;

        if (readerId !== story.id) {
            readerId = story.id;
            lastCardId = story.id;

            const heading =
                buildReader(story);

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

            heading.focus({
                preventScroll: true
            });
        }

        const chapter =
            params.get("chapter");

        if (
            /^[1-4]$/.test(chapter || "") &&
            story.kind === "group"
        ) {
            const target = $(
                "chapter-" + chapter
            );

            target.tabIndex = -1;

            target.focus({
                preventScroll: true
            });

            target.scrollIntoView({
                block: "start",
                behavior: "auto"
            });
        }
    }

    /* ================= SEARCH AND RESET ================= */

    $("storySearch").addEventListener(
        "input",
        event => {
            filters.q =
                event.target.value.slice(0, 200);

            writeFilters();
            render();
        }
    );

    $("resetFilters").onclick =
        resetFilters;

    $("emptyReset").onclick =
        resetFilters;

    $("searchButton").onclick = () => {
        if (readerId) {
            location.hash = "";
            route();
        }

        $("storySearch").focus();

        $("storySearch").scrollIntoView({
            block: "center"
        });
    };

    /* ================= NAVIGATION ================= */

    $("menuButton").onclick = () => {
        openDialog("navigation");

        $("menuButton").setAttribute(
            "aria-expanded",
            "true"
        );
    };

    $("navigation").addEventListener(
        "close",
        () => {
            $("menuButton").setAttribute(
                "aria-expanded",
                "false"
            );

            $("menuButton").focus();
        }
    );

    document.querySelectorAll("[data-close]")
        .forEach(button => {
            button.onclick = () => {
                $(button.dataset.close).close();
            };
        });

    /* Close dialogs when their backdrop is clicked. */

    document.querySelectorAll("dialog")
        .forEach(dialog => {
            dialog.addEventListener(
                "click",
                event => {
                    if (event.target !== dialog) {
                        return;
                    }

                    const rect =
                        dialog.getBoundingClientRect();

                    const outside =
                        event.clientX < rect.left ||
                        event.clientX > rect.right ||
                        event.clientY < rect.top ||
                        event.clientY > rect.bottom;

                    if (outside) {
                        dialog.close();
                    }
                }
            );
        });

    /* ================= SHARED LOCAL PROFILE ================= */

    const profileKey =
        "snapx-shared-profile";

    function readObject(key) {
        const value = JSON.parse(
            localStorage.getItem(key) || "null"
        );

        return (
            value &&
            typeof value === "object" &&
            !Array.isArray(value)
        )
            ? value
            : null;
    }

    function profileName() {
        try {
            const shared =
                readObject(profileKey);

            if (
                typeof shared?.name === "string"
            ) {
                return shared.name
                    .trim()
                    .slice(0, 60);
            }

            return String(
                readObject(
                    "snapx-discovery-v1"
                )?.profile?.name ||

                readObject(
                    "snapx-campaign-demo-v1"
                )?.profile?.name ||

                ""
            )
                .trim()
                .slice(0, 60);
        } catch {
            return "";
        }
    }

    function updateAvatar() {
        const name = profileName();

        $("profileButton").textContent = name
            ? Array.from(name)[0].toLocaleUpperCase()
            : "?";

        $("profileButton").setAttribute(
            "aria-label",

            name
                ? `Edit local profile for ${name}`
                : "Edit local profile"
        );
    }

    $("profileButton").onclick = () => {
        $("profileName").value =
            profileName();

        $("profileFeedback").textContent =
            "";

        openDialog("profileDialog");
    };

    $("profileForm").onsubmit = event => {
        event.preventDefault();

        const name = $("profileName")
            .value
            .trim()
            .slice(0, 60);

        if (!name) {
            $("profileFeedback").textContent =
                "Enter a display name.";

            $("profileName").focus();
            return;
        }

        let saved = true;

        try {
            localStorage.setItem(
                profileKey,
                JSON.stringify({ name })
            );
        } catch {
            saved = false;
        }

        /*
         * Preserve legacy data while updating only the profile.
         */

        for (const key of [
            "snapx-discovery-v1",
            "snapx-campaign-demo-v1"
        ]) {
            try {
                const record =
                    readObject(key) || {};

                record.profile = { name };

                localStorage.setItem(
                    key,
                    JSON.stringify(record)
                );
            } catch {
                saved = false;
            }
        }

        updateAvatar();

        if (saved) {
            $("profileDialog").close();

            notify(
                "Display name saved in this browser."
            );
        } else {
            $("profileFeedback").textContent =
                "Browser storage could not be fully updated. Your name may differ between pages.";
        }
    };

    /* ================= PAGE EVENTS ================= */

    window.addEventListener(
        "storage",
        updateAvatar
    );

    window.addEventListener(
        "pageshow",
        updateAvatar
    );

    window.addEventListener(
        "focus",
        updateAvatar
    );

    window.addEventListener(
        "hashchange",
        route
    );

    window.addEventListener(
        "popstate",
        () => {
            readFilters();
            render();
            route();
        }
    );

    /* ================= INITIALISE ================= */

    $("year").textContent =
        new Date().getFullYear();

    readFilters();
    render();
    updateAvatar();
    route();

    window.snapxNigeriaCardPhotos?.start();

    if (!rawPhotos.length) {
        notify(
            "Community profiles are ready. Load discovery-culture.js before nigeria.js to include Culture photographs."
        );
    }
})();


/* ================= AUTOMATIC NIGERIA HERO ================= */

(() => {
    const carousel = document.getElementById(
        "nigeriaHeroCarousel"
    );

    if (
        !carousel ||
        carousel.dataset.ready === "true"
    ) {
        return;
    }

    carousel.dataset.ready = "true";

    const track = document.getElementById(
        "heroCarouselTrack"
    );

    const slides = [
        ...carousel.querySelectorAll(
            ".hero-slide"
        )
    ];

    const dots = [
        ...carousel.querySelectorAll(
            "[data-hero-slide]"
        )
    ];

    const playButton = document.getElementById(
        "heroPlayPause"
    );

    const status = document.getElementById(
        "heroSlideStatus"
    );

    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* Change this number to adjust slideshow speed. */
    const interval = 6000;

    let current = 0;
    let timer = null;

    let paused =
        motion.matches ||
        navigator.connection?.saveData === true;

    let hovered = false;
    let focused = false;

    /* ================= TIMER ================= */

    function stopTimer() {
        clearTimeout(timer);
        timer = null;
    }

    /* ================= LOCAL IMAGE LOADING ================= */

    function prepare(
        index,
        priority = "low"
    ) {
        const image = slides[index].querySelector(
            "img"
        );

        if (!image) return;

        image.loading = "eager";
        image.fetchPriority = priority;

        if (
            !image.getAttribute("src") &&
            image.dataset.src
        ) {
            image.src = image.dataset.src;
        }
    }

    /* ================= PLAY BUTTON ================= */

    function updatePlayButton() {
        playButton.disabled =
            motion.matches;

        playButton.textContent = motion.matches
            ? "Auto-play off"
            : paused
                ? "Play"
                : "Pause";

        playButton.setAttribute(
            "aria-label",

            motion.matches
                ? "Automatic slideshow disabled for reduced motion"
                : paused
                    ? "Play automatic slideshow"
                    : "Pause automatic slideshow"
        );
    }

    /* ================= SCHEDULE NEXT SLIDE ================= */

    function schedule() {
        stopTimer();

        const browse = document.getElementById(
            "browseView"
        );

        const image = slides[current].querySelector(
            "img"
        );

        if (
            paused ||
            motion.matches ||
            hovered ||
            focused ||
            document.hidden ||
            browse?.hidden ||
            !image?.complete ||
            !image.naturalWidth
        ) {
            return;
        }

        timer = setTimeout(
            () => advance(1, false),
            interval
        );
    }

    /* ================= SHOW SLIDE ================= */

    function show(
        index,
        announce = false
    ) {
        current =
            (index + slides.length) %
            slides.length;

        prepare(
            current,
            "high"
        );

        track.style.transform =
            `translateX(-${current * 100}%)`;

        slides.forEach((slide, index) => {
            const active =
                index === current;

            slide.inert = !active;

            slide.setAttribute(
                "aria-hidden",
                String(!active)
            );
        });

        dots.forEach((dot, index) => {
            dot.setAttribute(
                "aria-pressed",
                String(index === current)
            );
        });

        if (announce) {
            status.textContent =
                slides[current].getAttribute(
                    "aria-label"
                );
        }

        if (
            slides[current]
                .querySelector("img")
                ?.complete
        ) {
            prepare(
                (current + 1) %
                slides.length
            );
        }

        schedule();
    }

    /* ================= NEXT / PREVIOUS ================= */

    function advance(
        direction,
        announce = true
    ) {
        let next = current;

        for (
            let count = 0;
            count < slides.length;
            count++
        ) {
            next =
                (
                    next +
                    direction +
                    slides.length
                ) % slides.length;

            if (
                !slides[next].classList.contains(
                    "is-unavailable"
                )
            ) {
                break;
            }
        }

        show(
            next,
            announce
        );
    }

    /* ================= IMAGE EVENTS ================= */

    slides.forEach((slide, index) => {
        const image = slide.querySelector(
            "img"
        );

        image.addEventListener(
            "load",
            () => {
                if (index === current) {
                    prepare(
                        (current + 1) %
                        slides.length
                    );

                    schedule();
                }
            }
        );

        image.addEventListener(
            "error",
            () => {
                slide.classList.add(
                    "is-unavailable"
                );

                image.hidden = true;

                const fallback =
                    document.createElement("p");

                fallback.className =
                    "hero-image-fallback";

                fallback.textContent =
                    "Add this photograph to the images/nigeria-hero folder.";

                slide.prepend(fallback);

                const allUnavailable =
                    slides.every(item => {
                        return item.classList.contains(
                            "is-unavailable"
                        );
                    });

                if (
                    index === current &&
                    !allUnavailable
                ) {
                    advance(
                        1,
                        false
                    );
                } else {
                    schedule();
                }
            },
            { once: true }
        );
    });

    /* ================= MANUAL CONTROLS ================= */

    document.getElementById(
        "heroPrevious"
    ).onclick = () => {
        advance(-1);
    };

    document.getElementById(
        "heroNext"
    ).onclick = () => {
        advance(1);
    };

    dots.forEach(dot => {
        dot.onclick = () => {
            show(
                Number(
                    dot.dataset.heroSlide
                ),

                true
            );
        };
    });

    playButton.onclick = () => {
        paused = !paused;

        if (!paused) {
            focused = false;
            hovered = false;
        }

        updatePlayButton();
        schedule();
    };

    /* ================= PAUSE WHILE INTERACTING ================= */

    carousel.addEventListener(
        "mouseenter",
        () => {
            hovered = true;
            stopTimer();
        }
    );

    carousel.addEventListener(
        "mouseleave",
        () => {
            hovered = false;
            schedule();
        }
    );

    carousel.addEventListener(
        "focusin",
        () => {
            focused = true;
            stopTimer();
        }
    );

    carousel.addEventListener(
        "focusout",
        event => {
            focused = Boolean(
                event.relatedTarget &&
                carousel.contains(
                    event.relatedTarget
                )
            );

            schedule();
        }
    );

    /* ================= PAGE AND ACCESSIBILITY EVENTS ================= */

    document.addEventListener(
        "visibilitychange",
        schedule
    );

    window.addEventListener(
        "hashchange",
        schedule
    );

    window.addEventListener(
        "pagehide",
        stopTimer
    );

    window.addEventListener(
        "pageshow",
        schedule
    );

    motion.addEventListener(
        "change",
        () => {
            paused = true;
            updatePlayButton();
            schedule();
        }
    );

    /* ================= INITIALISE ================= */

    updatePlayButton();
    show(0);
})();