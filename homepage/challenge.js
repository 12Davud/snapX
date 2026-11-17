"use strict";

/* ================= HELPERS ================= */

const $ = id => document.getElementById(id);

const photo = (id, width = 900) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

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

function image(url, alt, className = "") {
    const element = node("img", className);

    element.src = url;
    element.alt = alt;
    element.loading = "lazy";
    element.decoding = "async";

    return element;
}

function link(text, url, className = "") {
    const element = node("a", className, text);

    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";

    return element;
}


/* ================= CAMPAIGN TYPES ================= */

const types = [
    {
        id: "showcase",
        name: "Monthly Showcase",
        number: "01",
        pace: "MONTHLY · UP TO 3 PHOTOS",
        description:
            "Your best photographs, a shared theme, " +
            "and the story behind each frame."
    },
    {
        id: "edit",
        name: "Edit Lab",
        number: "02",
        pace: "ALTERNATING EVENT · 1 EDIT",
        description:
            "One licensed source. Different interpretations. " +
            "Share your editing process."
    },
    {
        id: "story",
        name: "Photo Story",
        number: "03",
        pace: "ALTERNATING EVENT · 3–5 PHOTOS",
        description:
            "Build a short visual narrative with a beginning, " +
            "a middle, and an ending."
    },
    {
        id: "sprint",
        name: "Creative Sprint",
        number: "04",
        pace: "WEEKLY · 1 PHOTO",
        description:
            "A small assignment to sharpen your eye. " +
            "Beginner-friendly and easy to try."
    }
];


/* ================= PHOTOGRAPHY ================= */

const pictures = [
    "photo-1519608487953-e999c86e7455",
    "photo-1529139574466-a303027c1d8b",
    "photo-1500530855697-b586d89ba3ee",
    "photo-1470770841072-f978cf4d019e",
    "photo-1487958449943-2429e8be8625",
    "photo-1534528741775-53994a69daeb",
    "photo-1470252649378-9c29740c9fa8",
    "photo-1441974231531-c6227db76b6e"
];

// Licensed source for Edit Lab.
// Attribution and licence links are displayed with the comparison.

const source = {
    url:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/" +
        "3/3f/Fronalpstock_big.jpg/960px-Fronalpstock_big.jpg",

    page:
        "https://commons.wikimedia.org/wiki/File:Fronalpstock_big.jpg",

    author: "Hannes Röst",

    licence:
        "https://creativecommons.org/licenses/by-sa/3.0/"
};


/* ================= DEMO CAMPAIGNS ================= */

// Phases are fixed for demonstrating the interface.
// A live contest must enforce deadlines on the server.

const campaigns = [
    {
        id: "life-in-motion",
        type: "showcase",
        title: "Life in Motion",
        status: "active",
        phase: "submissions",
        theme: "Movement",
        cover: pictures[0],
        deadline: "14 Nov 2026 · 23:59 WAT",
        min: 1,
        max: 3,

        description:
            "Freeze a fleeting moment or explore intentional blur. " +
            "Show movement through your own perspective.",

        prompt:
            "Find movement in everyday life: a gesture, a passing " +
            "train, a busy street, or a quiet detail in motion.",

        schedule: [
            "1–14 November: submissions and open gallery",
            "15–21 November: Community Choice voting",
            "22–28 November: vote review and judging",
            "29 November: sample results announcement"
        ],

        count: 9
    },
    {
        id: "mountain-mood",
        type: "edit",
        title: "One Frame, Your Mood",
        status: "active",
        phase: "voting",
        theme: "Colour & atmosphere",
        cover: pictures[3],
        deadline: "20 Nov 2026 · 23:59 WAT",
        min: 1,
        max: 1,

        description:
            "Explore a licensed mountain panorama and compare " +
            "different colour treatments. Voting is open in this demo.",

        prompt:
            "Start with the specified source and create a distinct " +
            "atmosphere through colour, tone, and local adjustments. " +
            "Explain every major change.",

        schedule: [
            "1–10 November: editing and submissions",
            "11–20 November: Community Choice voting",
            "21–24 November: review and judging",
            "25 November: sample results announcement"
        ],

        count: 6
    },
    {
        id: "one-colour",
        type: "sprint",
        title: "One Colour, Many Stories",
        status: "active",
        phase: "submissions",
        theme: "One dominant colour",
        cover: pictures[6],
        deadline: "15 Nov 2026 · 23:59 WAT",
        min: 1,
        max: 1,

        description:
            "Find one colour that catches your eye. Make one " +
            "thoughtful photograph and tell us what you noticed.",

        prompt:
            "Use a single dominant colour to bring your composition " +
            "together. Any camera is welcome; the goal is practice.",

        schedule: [
            "9–15 November: photograph, submit, and explore",
            "16 November: an unranked participant gallery"
        ],

        count: 5
    },
    {
        id: "my-neighbourhood",
        type: "story",
        title: "A Day in My Neighbourhood",
        status: "upcoming",
        phase: "upcoming",
        theme: "Everyday connections",
        cover: pictures[2],
        deadline: "Opens 1 Dec 2026 · 09:00 WAT",
        min: 3,
        max: 5,

        description:
            "Tell a connected story in three to five photographs, " +
            "with a short narrative and process notes.",

        prompt:
            "Introduce a place, follow a moment or person with " +
            "permission, and end with a frame that leaves an impression.",

        schedule: [
            "1–14 December: photo-story submissions",
            "15–21 December: Community Choice voting",
            "22–28 December: review and judging",
            "29 December: sample results announcement"
        ],

        count: 0
    },
    {
        id: "october-light",
        type: "showcase",
        title: "The Art of Everyday Light",
        status: "completed",
        phase: "completed",
        theme: "Light",
        cover: pictures[5],
        deadline: "Completed · 31 Oct 2026",
        min: 1,
        max: 3,

        description:
            "Explore illustrative results celebrating thoughtful " +
            "light, composition, and storytelling.",

        prompt:
            "Find a familiar subject transformed by light.",

        schedule: [
            "1–14 October: submissions",
            "15–21 October: community voting",
            "22–28 October: judging and review",
            "29 October: sample results"
        ],

        count: 7
    },
    {
        id: "quiet-tones",
        type: "edit",
        title: "Quiet Tones",
        status: "completed",
        phase: "completed",
        theme: "Subtle colour",
        cover: pictures[3],
        deadline: "Completed · 25 Oct 2026",
        min: 1,
        max: 1,

        description:
            "An archived Edit Lab demonstration using " +
            "the same licensed source panorama.",

        prompt:
            "Build an understated colour treatment while " +
            "retaining detail and explaining the edit.",

        schedule: [
            "1–10 October: editing",
            "11–20 October: voting",
            "21–24 October: review",
            "25 October: sample results"
        ],

        count: 6
    }
];


/* ================= SAMPLE ENTRIES ================= */

// Names, titles, vote counts and placements are illustrative.
// Stock photographs are not attributed to these fictional members.

const names = [
    "Tunde Adebayo",
    "Ella Martins",
    "Amara Bello",
    "James Okafor",
    "Nina Cole",
    "David Mensah",
    "Kola Ade",
    "Zainab Yusuf",
    "Ada Eze"
];

const entryTitles = [
    "A passing moment",
    "Light between places",
    "A closer look",
    "A different rhythm",
    "Quiet movement",
    "Along the way",
    "Everyday stories",
    "In the frame",
    "New perspectives"
];

const entries = campaigns.flatMap(campaign => {
    return Array.from({ length: campaign.count }, (_, index) => ({
        id: `${campaign.id}-${index}`,
        campaign: campaign.id,
        author: names[index % names.length],
        title: entryTitles[index % entryTitles.length],

        caption:
            "Sample entry for this frontend demonstration. " +
            "Names, titles, vote counts, and results are illustrative.",

        photos: [
            {
                url:
                    campaign.type === "edit"
                        ? source.url
                        : photo(pictures[index % pictures.length]),

                title: "Sample photograph",

                process:
                    campaign.type === "edit"
                        ? "Illustrative colour treatment: reduced saturation, " +
                          "increased contrast, and a subtle warm tone. " +
                          "The comparison uses a CSS filter for demonstration; " +
                          "it is not a participant’s submitted edit."
                        : "Sample process note: look for a clear subject, " +
                          "choose a supportive background, and adjust " +
                          "exposure and contrast with restraint.",

                unedited: false
            }
        ],

        baseVotes:
            24 + ((index * 37 + campaign.id.length * 11) % 180),

        local: false,

        edited: campaign.type === "edit"
    }));
});


/* ================= LOCAL STATE ================= */

const storageKey = "snapx-campaign-demo-v1";

let state = {
    profile: null,
    votes: {}
};

try {
    const saved = JSON.parse(
        localStorage.getItem(storageKey) || "null"
    );

    if (saved && typeof saved === "object") {
        if (
            saved.profile &&
            typeof saved.profile.name === "string"
        ) {
            state.profile = {
                name: saved.profile.name.slice(0, 60)
            };
        }

        if (
            saved.votes &&
            typeof saved.votes === "object" &&
            !Array.isArray(saved.votes)
        ) {
            Object.entries(saved.votes).forEach(([id, entryId]) => {
                const valid = entries.some(entry => {
                    return (
                        entry.id === entryId &&
                        entry.campaign === id
                    );
                });

                if (typeof entryId === "string" && valid) {
                    state.votes[id] = entryId;
                }
            });
        }
    }
} catch {
    // Continue with in-memory state.
}

let activeStatus = "active";
let activeType = "all";
let lastFocus = null;
let toastTimer;
let afterProfile = null;

const uploadedUrls = [];

function typeFor(campaign) {
    return types.find(type => type.id === campaign.type);
}

function campaignFor(id) {
    return campaigns.find(campaign => campaign.id === id);
}

function entriesFor(campaign) {
    return entries.filter(entry => {
        return entry.campaign === campaign.id;
    });
}

function votesFor(entry) {
    return (
        entry.baseVotes +
        Number(state.votes[entry.campaign] === entry.id)
    );
}

function phaseName(campaign) {
    return {
        submissions: "Submissions open",
        voting: "Demo voting open",
        upcoming: "Upcoming",
        completed: "Completed"
    }[campaign.phase];
}

function persist() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(state));
        return true;
    } catch {
        return false;
    }
}

function notify(message) {
    clearTimeout(toastTimer);

    $("toast").textContent = message;

    toastTimer = setTimeout(() => {
        $("toast").textContent = "";
    }, 4500);
}

function saveNotice(message) {
    notify(
        message +
        (
            persist()
                ? " Saved in this browser."
                : " Saved for this visit only."
        )
    );
}


/* ================= DIALOG ================= */

function openDialog(label, title) {
    if (!$("challengeDialog").open) {
        lastFocus = document.activeElement;
    }

    $("dialogLabel").textContent = label;
    $("dialogTitle").textContent = title;
    $("dialogBody").replaceChildren();

    if (!$("challengeDialog").open) {
        $("challengeDialog").showModal();
    }

    document.body.style.overflow = "hidden";

    $("closeDialog").focus();

    $("challengeDialog").scrollTop = 0;
}

function copy(text, className = "dialog-copy") {
    const paragraph = node("p", className, text);

    $("dialogBody").append(paragraph);

    return paragraph;
}

$("closeDialog").addEventListener("click", () => {
    $("challengeDialog").close();
});

$("challengeDialog").addEventListener("close", () => {
    document.body.style.overflow = "";

    afterProfile = null;

    if (lastFocus?.isConnected) {
        lastFocus.focus();
    } else {
        $("typeFilter").focus();
    }
});

$("challengeDialog").addEventListener("click", event => {
    if (event.target !== $("challengeDialog")) return;

    const bounds = event.target.getBoundingClientRect();

    const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (outside) event.target.close();
});


/* ================= LOCAL PROFILE ================= */

function updateProfile() {
    $("profileButton").textContent = state.profile
        ? state.profile.name
        : "Demo profile";
}

function openProfile(next = null) {
    afterProfile = next;

    openDialog(
        "LOCAL DEMO PROFILE",
        "Choose a display name"
    );

    copy(
        "This is a browser-only demonstration, not registration " +
        "or identity verification. Do not enter a password or " +
        "sensitive information."
    );

    const form = node("form", "site-form");

    form.innerHTML = `
        <label>
            Display name
            <input
                name="name"
                maxlength="60"
                autocomplete="nickname"
                required
            >
        </label>

        <button type="submit" class="button dark">
            Save display name
        </button>
    `;

    form.elements.name.value = state.profile?.name || "";

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = form.elements.name.value.trim();

        if (!name) {
            notify("Enter a display name.");
            return;
        }

        state.profile = { name };

        updateProfile();

        saveNotice("Display name updated.");

        const continueAction = afterProfile;

        afterProfile = null;

        if (continueAction) {
            continueAction();
        } else {
            $("challengeDialog").close();
        }
    });

    $("dialogBody").append(form);

    if (state.profile && !next) {
        $("dialogBody").append(
            button(
                "Clear local profile and demo votes",
                "text-button",
                () => {
                    state = {
                        profile: null,
                        votes: {}
                    };

                    persist();
                    updateProfile();

                    $("challengeDialog").close();

                    notify(
                        "Local profile and demo votes cleared. " +
                        "Local entries remain until reload."
                    );
                }
            )
        );
    }
}

$("profileButton").addEventListener("click", () => {
    openProfile();
});


/* ================= MAIN FILTERS ================= */

function scrollToCampaigns() {
    const reducedMotion = matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    $("campaigns").scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth"
    });
}

types.forEach(type => {
    const card = button("", "type-card", () => {
        activeType = type.id;

        $("typeFilter").value = type.id;

        renderCampaigns();

        scrollToCampaigns();
    });

    card.dataset.type = type.id;

    card.append(
        node("span", "type-number", type.number),
        node("h3", "", type.name),
        node("p", "", type.description),
        node("small", "", `${type.pace} ↗`)
    );

    $("typeGrid").append(card);

    const option = node("option", "", type.name);

    option.value = type.id;

    $("typeFilter").append(option);
});

["active", "upcoming", "completed"].forEach(status => {
    const text =
        status.charAt(0).toUpperCase() + status.slice(1);

    const tab = button(text, "", () => {
        activeStatus = status;
        renderCampaigns();
    });

    tab.dataset.status = status;

    $("statusTabs").append(tab);
});

$("typeFilter").addEventListener("change", event => {
    activeType = event.target.value;

    renderCampaigns();
});

$("resetFilters").addEventListener("click", () => {
    activeType = "all";
    activeStatus = "active";

    $("typeFilter").value = "all";

    renderCampaigns();

    $("typeFilter").focus();
});


/* ================= CAMPAIGN CARDS ================= */

function renderCampaigns() {
    const visible = campaigns.filter(campaign => {
        return (
            campaign.status === activeStatus &&
            (
                activeType === "all" ||
                campaign.type === activeType
            )
        );
    });

    $("campaignGrid").replaceChildren();

    $("campaignEmpty").hidden = visible.length > 0;

    $("campaignStatus").textContent =
        `${visible.length} ${activeStatus} ` +
        `${visible.length === 1 ? "campaign" : "campaigns"}` +
        " · demo schedule · Africa/Lagos (WAT)";

    $("statusTabs").querySelectorAll("button").forEach(tab => {
        tab.setAttribute(
            "aria-pressed",
            String(tab.dataset.status === activeStatus)
        );
    });

    $("typeGrid").querySelectorAll("button").forEach(card => {
        card.setAttribute(
            "aria-pressed",
            String(card.dataset.type === activeType)
        );
    });

    visible.forEach(campaign => {
        const card = node("article", "campaign-card");

        const cover = node("div", "campaign-cover");

        cover.append(
            image(photo(campaign.cover), campaign.title),
            node(
                "span",
                "status-pill",
                phaseName(campaign)
            )
        );

        const body = node("div", "campaign-body");

        body.append(
            node(
                "span",
                "campaign-type",
                typeFor(campaign).name.toUpperCase()
            ),
            node("h3", "", campaign.title),
            node("p", "", campaign.description)
        );

        const meta = node("div", "campaign-meta");

        meta.append(
            node("span", "", campaign.deadline),
            node(
                "span",
                "",
                `${entriesFor(campaign).length} demo entries`
            )
        );

        const actionText =
            campaign.phase === "completed"
                ? "Explore results ↗"
                : campaign.phase === "upcoming"
                    ? "Preview campaign ↗"
                    : "View campaign ↗";

        body.append(
            meta,
            button(actionText, "button dark", () => {
                showCampaign(
                    campaign.id,
                    campaign.phase === "completed"
                        ? "results"
                        : "brief"
                );
            })
        );

        card.append(cover, body);

        $("campaignGrid").append(card);
    });
}


/* ================= RULES AND CRITERIA ================= */

function criteria(campaign) {
    if (campaign.type === "edit") {
        return [
            "Editing craft · 50%",
            "Process explanation · 30%",
            "Creative interpretation · 20%"
        ];
    }

    if (campaign.type === "story") {
        return [
            "Storytelling · 40%",
            "Sequencing · 30%",
            "Photographic quality · 20%",
            "Process explanation · 10%"
        ];
    }

    return [
        "Creativity · 30%",
        "Storytelling · 30%",
        "Composition · 25%",
        "Theme interpretation · 15%"
    ];
}

function sourceCredit() {
    const paragraph = node("p", "source-credit");

    paragraph.append(
        document.createTextNode(
            `Source: “Fronalpstock big” by ${source.author}. `
        ),
        link("Original and attribution", source.page),
        document.createTextNode(" · "),
        link("CC BY-SA 3.0", source.licence),
        document.createTextNode(
            ". Demo treatments change colour and contrast. " +
            "Shared adaptations must retain attribution, identify " +
            "changes, and use the same or a compatible licence."
        )
    );

    $("dialogBody").append(paragraph);
}


/* ================= EDIT LAB COMPARISON ================= */

function comparison() {
    const box = node("div", "comparison");

    box.append(
        image(
            source.url,
            "Original Fronalpstock panorama"
        ),
        image(
            source.url,
            "Illustrative colour treatment of the same panorama",
            "edited"
        )
    );

    $("dialogBody").append(box);

    const labels = node("div", "comparison-labels");

    labels.append(
        node("span", "", "Illustrative edited area"),
        node("span", "", "Original source")
    );

    $("dialogBody").append(labels);

    const control = node(
        "label",
        "range-label",
        "Compare the source and sample colour treatment"
    );

    const range = node("input");

    range.type = "range";
    range.min = "0";
    range.max = "100";
    range.value = "50";

    range.setAttribute(
        "aria-label",
        "Before and after comparison"
    );

    range.addEventListener("input", () => {
        box.style.setProperty(
            "--split",
            `${range.value}%`
        );
    });

    control.append(range);

    $("dialogBody").append(control);

    sourceCredit();
}


/* ================= CAMPAIGN DETAILS ================= */

function showCampaign(
    id,
    tab = "brief",
    entrySort = "featured"
) {
    const campaign = campaignFor(id);

    if (!campaign) return;

    openDialog(
        typeFor(campaign).name.toUpperCase(),
        campaign.title
    );

    copy(
        `${phaseName(campaign)} · ${campaign.deadline}`
    );

    const tabs = node("div", "dialog-tabs");

    ["brief", "entries", "results"].forEach(value => {
        const text =
            value.charAt(0).toUpperCase() + value.slice(1);

        const item = button(text, "", () => {
            showCampaign(id, value);
        });

        item.setAttribute(
            "aria-pressed",
            String(value === tab)
        );

        tabs.append(item);
    });

    $("dialogBody").append(tabs);

    if (tab === "entries") {
        renderEntryGallery(campaign, entrySort);
        return;
    }

    if (tab === "results") {
        renderResults(campaign);
        return;
    }

    copy(campaign.prompt);

    const actions = node("div", "dialog-actions");

    if (campaign.phase === "submissions") {
        actions.append(
            button(
                "Try a submission ↗",
                "button lime",
                () => showSubmission(campaign)
            )
        );
    }

    if (campaign.phase === "voting") {
        actions.append(
            button(
                "Explore entries & vote ↗",
                "button lime",
                () => showCampaign(id, "entries")
            )
        );
    }

    if (campaign.phase === "upcoming") {
        actions.append(
            node(
                "span",
                "status-pill",
                "Submissions have not opened"
            )
        );
    }

    actions.append(
        button(
            "Share campaign",
            "button outline",
            () => showShare(campaign)
        )
    );

    $("dialogBody").append(actions);

    if (campaign.type === "edit") {
        comparison();
    }

    const columns = node("div", "brief-columns");

    const rules = node("article", "brief-block");

    rules.append(node("h3", "", "Submission rules"));

    const list = node("ul");

    const quantity =
        campaign.min === campaign.max
            ? campaign.max
            : `${campaign.min}–${campaign.max}`;

    const rulesText = [
        `${quantity} ${
            campaign.type === "edit"
                ? "edited photograph"
                : "photographs"
        } per entry; one local entry per campaign.`,

        "Include a title, caption, and process note for every photograph.",

        "Unedited work is welcome: explain capture settings, light, and composition.",

        campaign.type === "edit"
            ? "Use the specified source and follow its attribution and share-alike licence."
            : "Use your own photographs and respect privacy, consent, and image ownership.",

        campaign.type === "story"
            ? "Sequence your photographs deliberately and include a short narrative."
            : "Explain how your work responds to the theme."
    ];

    rulesText.forEach(text => {
        list.append(node("li", "", text));
    });

    rules.append(list);

    const judging = node("article", "brief-block");

    judging.append(
        node(
            "h3",
            "",
            campaign.type === "sprint"
                ? "Practice, not rankings"
                : "Judging & Community Choice"
        )
    );

    const judgingList = node("ul");

    const judgingText =
        campaign.type === "sprint"
            ? [
                "All skill levels and cameras welcome.",
                "No public vote or ranked winner for this practice sprint.",
                "Reflect on what you tried and what you learned."
            ]
            : [
                ...criteria(campaign),

                "Judged top five and a separate Community Choice award.",

                "One demo voting choice per campaign; changeable until voting closes.",

                "Verified live accounts and server-side enforcement are not implemented."
            ];

    judgingText.forEach(text => {
        judgingList.append(node("li", "", text));
    });

    judging.append(judgingList);

    columns.append(rules, judging);

    $("dialogBody").append(columns);

    const timeline = node("ol", "phase-list");

    campaign.schedule.forEach(text => {
        timeline.append(node("li", "", text));
    });

    $("dialogBody").append(timeline);

    copy(
        "Demo phases are fixed for previewing the interface. " +
        "A live contest must enforce its schedule and voting " +
        "rules on the server.",
        "form-note"
    );
}


/* ================= ENTRY GALLERY ================= */

function renderEntryGallery(campaign, sort) {
    const group = entriesFor(campaign);

    const tools = node("div", "entry-tools");

    tools.append(
        node(
            "p",
            "",
            `${group.length} entries · ` +
            (
                campaign.phase === "voting"
                    ? "Sample standings; one local choice per campaign"
                    : "Voting is closed in this phase"
            )
        )
    );

    const select = node("select");

    select.setAttribute(
        "aria-label",
        "Sort campaign entries"
    );

    [
        ["featured", "Sort: Featured"],
        ["latest", "Sort: Newest"],
        ["votes", "Sort: Demo votes"]
    ].forEach(([value, text]) => {
        const option = node("option", "", text);

        option.value = value;

        if (
            value === "votes" &&
            campaign.phase !== "voting" &&
            campaign.phase !== "completed"
        ) {
            option.disabled = true;
        }

        select.append(option);
    });

    select.value = sort;

    select.addEventListener("change", () => {
        showCampaign(
            campaign.id,
            "entries",
            select.value
        );
    });

    tools.append(select);

    $("dialogBody").append(tools);

    if (!group.length) {
        copy(
            "No entries yet. This gallery will fill when " +
            "local demo submissions are added."
        );

        if (campaign.phase === "submissions") {
            $("dialogBody").append(
                button(
                    "Try the first submission",
                    "button lime",
                    () => showSubmission(campaign)
                )
            );
        }

        return;
    }

    const ordered = [...group];

    if (sort === "latest") {
        ordered.reverse();
    }

    if (sort === "votes") {
        ordered.sort((a, b) => {
            return votesFor(b) - votesFor(a);
        });
    }

    const grid = node("div", "entry-grid");

    ordered.forEach(entry => {
        const card = node("article", "entry-card");

        const open = button(
            "",
            "entry-open",
            () => showEntry(entry.id)
        );

        open.setAttribute(
            "aria-label",
            `Open ${entry.title}`
        );

        const preview = image(
            entry.photos[0].url,
            entry.title
        );

        if (entry.edited) {
            preview.style.filter =
                "saturate(.65) contrast(1.15) sepia(.14)";
        }

        open.append(preview);

        const body = node("div", "entry-body");

        body.append(
            node("h3", "", entry.title),
            node(
                "p",
                "",
                `${entry.author} · ${
                    entry.local
                        ? "Local preview"
                        : "Sample entry"
                }`
            )
        );

        if (
            campaign.phase === "voting" ||
            campaign.phase === "completed"
        ) {
            body.append(
                node(
                    "p",
                    "",
                    `${votesFor(entry)} illustrative votes`
                )
            );
        }

        const actions = node("div", "entry-actions");

        if (campaign.phase === "voting") {
            const vote = button(
                state.votes[campaign.id] === entry.id
                    ? "Your choice ✓"
                    : "Vote · demo",

                "",

                () => castVote(
                    campaign,
                    entry,
                    () => showCampaign(
                        campaign.id,
                        "entries",
                        sort
                    )
                )
            );

            vote.setAttribute(
                "aria-pressed",
                String(
                    state.votes[campaign.id] === entry.id
                )
            );

            actions.append(vote);
        }

        actions.append(
            button(
                "View process",
                "",
                () => showEntry(entry.id)
            ),
            button(
                "Share",
                "",
                () => showShare(campaign, entry)
            )
        );

        body.append(actions);

        card.append(open, body);

        grid.append(card);
    });

    $("dialogBody").append(grid);

    if (campaign.phase === "voting") {
        copy(
            "Counts are seeded sample totals plus your browser’s " +
            "selection. They are not live standings. Clearing " +
            "browser data can reset demo votes.",
            "form-note"
        );
    }
}


/* ================= ENTRY DETAILS ================= */

function showEntry(id) {
    const entry = entries.find(entry => entry.id === id);

    if (!entry) return;

    const campaign = campaignFor(entry.campaign);

    openDialog("CAMPAIGN ENTRY", entry.title);

    copy(
        `${entry.author} · ${campaign.title} · ` +
        (entry.local ? "Local preview" : "Sample entry")
    );

    copy(entry.caption);

    const actions = node("div", "dialog-actions");

    actions.append(
        button(
            "← Back to gallery",
            "button outline",
            () => showCampaign(campaign.id, "entries")
        ),
        button(
            "Share entry ↗",
            "button dark",
            () => showShare(campaign, entry)
        )
    );

    if (campaign.phase === "voting") {
        const vote = button(
            state.votes[campaign.id] === entry.id
                ? "Your choice ✓"
                : "Vote for this entry · demo",

            "button lime",

            () => castVote(
                campaign,
                entry,
                () => showEntry(id)
            )
        );

        vote.setAttribute(
            "aria-pressed",
            String(
                state.votes[campaign.id] === entry.id
            )
        );

        actions.append(vote);
    }

    $("dialogBody").append(actions);

    if (campaign.type === "edit" && !entry.local) {
        comparison();
    }

    entry.photos.forEach((photograph, index) => {
        if (campaign.type !== "edit" || entry.local) {
            $("dialogBody").append(
                image(
                    photograph.url,
                    photograph.title,
                    "entry-image"
                )
            );
        }

        const process = node("article", "entry-process");

        process.append(
            node(
                "h3",
                "",
                `${index + 1}. ${photograph.title}` +
                (photograph.unedited ? " · Unedited" : "")
            ),
            node("p", "", photograph.process)
        );

        $("dialogBody").append(process);
    });

    if (campaign.type === "edit" && entry.local) {
        sourceCredit();
    }
}


/* ================= DEMO VOTING ================= */

function castVote(campaign, entry, refresh) {
    if (campaign.phase !== "voting") {
        notify("Voting is not open for this campaign.");
        return;
    }

    if (!state.profile) {
        openProfile(() => {
            castVote(campaign, entry, refresh);
        });

        return;
    }

    if (state.votes[campaign.id] === entry.id) {
        notify(
            "This entry is already your choice. " +
            "Select another entry to change it."
        );

        return;
    }

    state.votes[campaign.id] = entry.id;

    saveNotice(
        "Demo vote recorded. One choice per campaign."
    );

    refresh();
}


/* ================= SAMPLE RESULTS ================= */

function renderResults(campaign) {
    if (campaign.phase !== "completed") {
        copy(
            campaign.phase === "upcoming"
                ? "This campaign has not opened. Results will appear " +
                  "after submissions, voting, and review."
                : "Results are not available during this phase. " +
                  "Judging and Community Choice results appear after review."
        );

        return;
    }

    if (campaign.type === "sprint") {
        copy(
            "This is an unranked practice gallery. " +
            "Every participant is welcome."
        );

        return;
    }

    copy(
        "Illustrative results only. These placements are sample " +
        "content, not real awards. Judging is separate from " +
        "Community Choice voting."
    );

    const list = node("ol", "results-list");

    const awards = [
        "Gold champion",
        "Silver",
        "Bronze",
        "Honourable mention",
        "Honourable mention"
    ];

    entriesFor(campaign).slice(0, 5).forEach((entry, index) => {
        const item = node("li");

        item.append(
            node("span", "placement", String(index + 1)),
            image(entry.photos[0].url, entry.title)
        );

        const info = node("div");

        info.append(
            node(
                "strong",
                "",
                `${entry.author} · ${awards[index]}`
            ),
            node(
                "p",
                "",
                `${entry.title}. Sample judging note: a clear ` +
                "interpretation of the theme and thoughtful composition."
            )
        );

        item.append(info);

        list.append(item);
    });

    $("dialogBody").append(list);

    const choice =
        entriesFor(campaign)[5] ||
        entriesFor(campaign)[0];

    copy(
        `Community Choice · Sample result: ${choice.author} — ` +
        `${choice.title}. This is an additional award and does ` +
        "not determine the judged top five."
    );
}


/* ================= LOCAL SUBMISSIONS ================= */

function showSubmission(campaign) {
    if (campaign.phase !== "submissions") {
        notify("Submissions are not open for this campaign.");

        showCampaign(campaign.id);

        return;
    }

    const previousEntry = entries.find(entry => {
        return (
            entry.campaign === campaign.id &&
            entry.local
        );
    });

    if (previousEntry) {
        openDialog(
            "YOUR LOCAL ENTRY",
            "You have already entered this demo round"
        );

        copy(
            "One local entry per campaign. Your uploaded photographs " +
            "remain available until the page is reloaded."
        );

        $("dialogBody").append(
            button(
                "View your entry",
                "button dark",
                () => showEntry(previousEntry.id)
            )
        );

        return;
    }

    openDialog(
        "LOCAL SUBMISSION PREVIEW",
        campaign.title
    );

    const quantity =
        campaign.min === campaign.max
            ? campaign.max
            : `${campaign.min}–${campaign.max}`;

    copy(
        `Submit ${quantity} ${
            campaign.type === "edit"
                ? "edited image"
                : "photographs"
        }. Add a process explanation for each. Files stay ` +
        "in this visit and are not uploaded."
    );

    const form = node("form", "site-form");

    form.innerHTML = `
        <label>
            Display name
            <input
                name="author"
                maxlength="60"
                autocomplete="nickname"
                required
            >
        </label>

        <label>
            Entry title
            <input name="title" maxlength="100" required>
        </label>

        <label>
            ${
                campaign.type === "story"
                    ? "Your story"
                    : "Caption and connection to the theme"
            }

            <textarea
                name="caption"
                minlength="20"
                maxlength="3000"
                required
            ></textarea>
        </label>

        <label>
            JPEG, PNG or WebP · up to 5 MB each

            <input
                name="photos"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                ${campaign.max > 1 ? "multiple" : ""}
                required
            >
        </label>

        <div class="photo-fields"></div>

        <label class="check-label">

            <input name="rights" type="checkbox" required>

            <span>
                ${
                    campaign.type === "edit"
                        ? "I used the specified source, will retain " +
                          "attribution and indicate my changes, and agree " +
                          "to its CC BY-SA 3.0 share-alike terms."
                        : "These are my original photographs, and I have " +
                          "permission to share any identifiable subjects " +
                          "where needed."
                }
            </span>

        </label>

        <p class="form-note">
            Local preview only. Your photographs disappear on reload.
            The live contest will require verified accounts
            and published terms.
        </p>

        <p class="form-error" role="alert"></p>

        <button class="button lime" type="submit">
            Add local entry ↗
        </button>
    `;

    form.elements.author.value = state.profile?.name || "";

    const fields = form.querySelector(".photo-fields");

    form.elements.photos.addEventListener("change", () => {
        fields.replaceChildren();

        const files = [...form.elements.photos.files];

        files.forEach((file, index) => {
            const field = node("fieldset", "photo-field");

            field.append(
                node(
                    "legend",
                    "",
                    `Photo ${index + 1} · ${file.name}`
                )
            );

            const titleLabel = node(
                "label",
                "",
                "Photograph title"
            );

            const titleInput = node("input");

            titleInput.name = `photoTitle${index}`;
            titleInput.maxLength = 100;
            titleInput.required = true;

            titleLabel.append(titleInput);

            const processLabel = node(
                "label",
                "",
                "Capture settings and editing breakdown"
            );

            const processInput = node("textarea");

            processInput.name = `process${index}`;
            processInput.minLength = 20;
            processInput.maxLength = 4000;
            processInput.required = true;

            processInput.placeholder =
                "Explain the lighting, composition, tools and " +
                "editing steps. For unedited work, explain the capture.";

            processLabel.append(processInput);

            field.append(titleLabel, processLabel);

            if (campaign.type !== "edit") {
                const checkLabel = node(
                    "label",
                    "check-label"
                );

                const checkbox = node("input");

                checkbox.type = "checkbox";
                checkbox.name = `unedited${index}`;

                checkLabel.append(
                    checkbox,
                    node(
                        "span",
                        "",
                        "This photograph is unedited; " +
                        "my process note explains the capture."
                    )
                );

                field.append(checkLabel);
            }

            fields.append(field);
        });

        form.querySelector(".form-error").textContent =
            files.length < campaign.min ||
            files.length > campaign.max
                ? `Choose ${quantity} photographs.`
                : "";
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const error = form.querySelector(".form-error");

        const submit = form.querySelector('[type="submit"]');

        const files = [...form.elements.photos.files];

        error.textContent = "";

        const author = form.elements.author.value.trim();

        const title = form.elements.title.value.trim();

        const caption = form.elements.caption.value.trim();

        if (!author || !title || caption.length < 20) {
            error.textContent =
                "Add your name, title, and a caption " +
                "of at least 20 characters.";

            return;
        }

        if (
            files.length < campaign.min ||
            files.length > campaign.max
        ) {
            error.textContent =
                `Choose ${quantity} photographs.`;

            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        const invalidFile = files.some(file => {
            return (
                !allowedTypes.includes(file.type) ||
                file.size > 5 * 1024 * 1024
            );
        });

        if (invalidFile) {
            error.textContent =
                "Each file must be JPEG, PNG or WebP " +
                "and no larger than 5 MB.";

            return;
        }

        const missingProcess = files.some((file, index) => {
            return (
                !form.elements[`photoTitle${index}`].value.trim() ||
                form.elements[`process${index}`].value.trim().length < 20
            );
        });

        if (missingProcess) {
            error.textContent =
                "Every photograph needs a title and a process " +
                "note of at least 20 characters.";

            return;
        }

        submit.disabled = true;

        const decoded = [];

        try {
            for (let index = 0; index < files.length; index++) {
                const url = URL.createObjectURL(files[index]);

                decoded.push({
                    url,

                    title:
                        form.elements[`photoTitle${index}`].value.trim(),

                    process:
                        form.elements[`process${index}`].value.trim(),

                    unedited:
                        campaign.type !== "edit" &&
                        form.elements[`unedited${index}`].checked
                });

                const probe = new Image();

                probe.src = url;

                await probe.decode();
            }
        } catch {
            decoded.forEach(photograph => {
                URL.revokeObjectURL(photograph.url);
            });

            submit.disabled = false;

            error.textContent =
                "One image could not be read. " +
                "Choose a valid image file.";

            return;
        }

        if (
            !form.isConnected ||
            !$("challengeDialog").open
        ) {
            decoded.forEach(photograph => {
                URL.revokeObjectURL(photograph.url);
            });

            return;
        }

        decoded.forEach(photograph => {
            uploadedUrls.push(photograph.url);
        });

        const entry = {
            id:
                `local-${Date.now()}-` +
                Math.random().toString(36).slice(2, 8),

            campaign: campaign.id,
            author,
            title,
            caption,
            photos: decoded,
            baseVotes: 0,
            local: true,
            edited: false
        };

        entries.push(entry);

        state.profile = { name: author };

        persist();

        updateProfile();

        renderCampaigns();

        showEntry(entry.id);

        notify(
            "Local entry added. It stays in this visit only."
        );
    });

    $("dialogBody").append(form);

    if (campaign.type === "edit") {
        sourceCredit();
    }
}


/* ================= SHARING ================= */

function showShare(campaign, entry = null) {
    openDialog(
        "SHARE A CAMPAIGN",
        entry ? entry.title : campaign.title
    );

    const url = new URL(location.href);

    url.hash =
        `campaign=${encodeURIComponent(campaign.id)}` +
        (
            entry
                ? `&entry=${encodeURIComponent(entry.id)}`
                : ""
        );

    if (entry?.local) {
        copy(
            "This entry exists only in your browser tab. " +
            "Share the hosted campaign page instead; " +
            "other visitors cannot open this local upload."
        );

        url.hash =
            `campaign=${encodeURIComponent(campaign.id)}`;
    } else {
        copy(
            "Share this link after hosting the page. Recipients " +
            "can explore the demo entry and try voting locally."
        );
    }

    const input = node("input", "share-url");

    input.readOnly = true;
    input.value = url.href;

    input.setAttribute("aria-label", "Share link");

    $("dialogBody").append(input);

    const actions = node("div", "dialog-actions");

    actions.append(
        button(
            "Copy link",
            "button dark",
            async () => {
                try {
                    if (!navigator.clipboard) throw new Error();

                    await navigator.clipboard.writeText(
                        input.value
                    );

                    notify("Link copied.");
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
                            title: entry?.title || campaign.title,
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

    actions.append(
        button(
            "← Back to campaign",
            "button outline",
            () => showCampaign(campaign.id, "entries")
        )
    );

    $("dialogBody").append(actions);

    if (location.protocol === "file:") {
        copy(
            "This is a local file URL. Publish the page " +
            "to a website before sharing its links.",
            "form-note"
        );
    }
}


/* ================= DEEP LINKS ================= */

function openDeepLink() {
    const params = new URLSearchParams(
        location.hash.slice(1)
    );

    const campaign = campaignFor(
        params.get("campaign")
    );

    if (!campaign) return;

    const entry = entries.find(entry => {
        return (
            entry.id === params.get("entry") &&
            entry.campaign === campaign.id
        );
    });

    if (entry) {
        showEntry(entry.id);
    } else {
        showCampaign(campaign.id);
    }
}

window.addEventListener("hashchange", openDeepLink);


/* ================= PAGE ACTIONS ================= */

$("heroEnter").addEventListener("click", () => {
    showSubmission(
        campaignFor("life-in-motion")
    );
});

$("heroBrief").addEventListener("click", () => {
    showCampaign("life-in-motion");
});

$("monthlyRules").addEventListener("click", () => {
    showCampaign("life-in-motion");
});

$("pastResults").addEventListener("click", () => {
    showCampaign("october-light", "results");
});

$("myEntries").addEventListener("click", () => {
    openDialog(
        "YOUR LOCAL WORK",
        "My entries"
    );

    const localEntries = entries.filter(entry => entry.local);

    if (!localEntries.length) {
        copy(
            "You have not added any local entries this visit. " +
            "Try the Monthly Showcase or Creative Sprint."
        );

        $("dialogBody").append(
            button(
                "Try Monthly Showcase",
                "button lime",
                () => showSubmission(
                    campaignFor("life-in-motion")
                )
            )
        );

        return;
    }

    copy(
        "These photographs stay in the current visit only " +
        "and are not uploaded."
    );

    localEntries.forEach(entry => {
        const row = node("div", "creator-row");

        row.append(
            node(
                "p",
                "",
                `${entry.title} · ${
                    campaignFor(entry.campaign).title
                }`
            ),
            button(
                "View entry",
                "button outline",
                () => showEntry(entry.id)
            )
        );

        $("dialogBody").append(row);
    });
});


/* ================= WINNERS WALL ================= */

entriesFor(
    campaignFor("october-light")
).slice(0, 5).forEach((entry, index) => {
    const card = button(
        "",
        "winner-card",
        () => showEntry(entry.id)
    );

    card.append(
        image(entry.photos[0].url, entry.title)
    );

    const info = node("span", "winner-info");

    const placements = [
        "GOLD · 1ST",
        "SILVER · 2ND",
        "BRONZE · 3RD",
        "MENTION · 4TH",
        "MENTION · 5TH"
    ];

    info.append(
        node("small", "", placements[index]),
        node("strong", "", entry.author),
        node("span", "", "Sample winner")
    );

    card.append(info);

    $("winnerGrid").append(card);
});


/* ================= CLEAN UP LOCAL IMAGES ================= */

window.addEventListener("pagehide", event => {
    if (!event.persisted) {
        uploadedUrls.forEach(url => {
            URL.revokeObjectURL(url);
        });
    }
});


/* ================= INITIALIZE ================= */

updateProfile();

renderCampaigns();

openDeepLink();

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