// Steps of my journey, most recent first
// type: "work" or "education" (decides in which tab the step goes)
const journey = [
    {
        type: "work",
        date: "2024 – now",
        title: "Apprentice Open RAN & SMO Network Engineer",
        place: "Orange Innovation",
        logo: "img/journey/orange.jpeg",
        text: "I integrate RAN and core network components (srsRAN, Open5GS) on Kubernetes, extend the platform with IMS elements (Kamailio, PyHSS) for voice services, and automate deployments and tests with GitLab CI/CD.",
        current: true,
        links: [
            { url: "https://www.youtube.com/watch?v=kqOzEIKYIHw", text: "Watch my video about my work at Orange (French) →" },
            { url: "https://lnkd.in/p/ekqybUYQ", text: "Took part in a sustainability hackathon →" }
        ]
    },
    {
        type: "work",
        date: "2023 – 2024",
        title: "Product security",
        place: "Ineo Defense",
        logo: "img/journey/ineo-defense.png",
        text: "I worked on software security hardening: SBOM and CVE analysis, vulnerability management with Dependency Track, and secure design practices for the development teams."
    },
    {
        type: "education",
        date: "2024 – 2027",
        title: "Engineering degree in Networks & Computer Science",
        place: "Télécom SudParis, IP Paris",
        logo: "img/journey/telecom-sudparis.jpg",
        text: "Apprenticeship program, specialization in Network and Intelligent Architecture. Projects include a network diagnostic tool with SNMP/gNMI telemetry and a Django web app.",
        current: true
    },
    {
        type: "education",
        date: "2022 – 2024",
        title: "DUT Networks & Telecommunications",
        place: "Côte d'Azur University, Sophia Antipolis",
        logo: "img/journey/universite-cote-azur.jpg",
        text: "Two-year intensive program in networks and telecoms. I earned my CCNA 1 & 2 certifications and built a frame-analysis website on a Raspberry Pi for a Thales Alenia Space project."
    }
];

const timelineWork = document.querySelector("#timeline-work");
const timelineEducation = document.querySelector("#timeline-education");

/* =========================
   Build one <li> per step
   ========================= */
journey.forEach((step) => {
    const item = document.createElement("li");
    item.className = "step";
    if (step.current) item.classList.add("current");

    const date = document.createElement("span");
    date.className = "step-date";
    date.textContent = step.date;

    const title = document.createElement("h3");
    title.className = "step-title";
    title.textContent = step.title;

    const place = document.createElement("p");
    place.className = "step-place";
    place.textContent = step.place;

    const text = document.createElement("p");
    text.className = "step-text";
    text.textContent = step.text;

    // Header: logo on the left, title and place on the right
    const header = document.createElement("div");
    header.className = "step-header";

    if (step.logo) {
        const logo = document.createElement("img");
        logo.className = "step-logo";
        logo.src = step.logo;
        logo.alt = step.place + " logo";
        header.append(logo);
    }

    const info = document.createElement("div");
    info.append(title, place);
    header.append(info);

    item.append(date, header, text);

    // Optional links (video, LinkedIn post...)
    (step.links || []).forEach((entry) => {
        const link = document.createElement("a");
        link.className = "step-link";
        link.href = entry.url;
        link.textContent = entry.text;
        link.target = "_blank";
        link.rel = "noopener";
        item.append(link);
    });

    // Put the step in the right tab
    const list = step.type === "education" ? timelineEducation : timelineWork;
    list.append(item);
});

/* =========================
   Tabs: show the clicked timeline, hide the other one
   ========================= */
const journeyTabs = document.querySelectorAll(".journey-tab");

journeyTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        journeyTabs.forEach((other) => {
            const isClicked = other === tab;
            other.classList.toggle("active", isClicked);
            document.getElementById(other.dataset.tab).hidden = !isClicked;
        });
    });
});