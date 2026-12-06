// Steps of my journey, most recent first
// Steps of my journey, most recent first
const journey = [
    {
        date: "2024 – now",
        title: "Apprentice Open RAN & SMO Network Engineer",
        place: "Orange Innovation",
        text: "I integrate RAN and core network components (srsRAN, Open5GS) on Kubernetes, extend the platform with IMS elements (Kamailio, PyHSS) for voice services, and automate deployments and tests with GitLab CI/CD.",
        current: true,
        links: [
            { url: "https://www.youtube.com/watch?v=kqOzEIKYIHw", text: "Watch my video about my work at Orange (French)→" },
            { url: "https://lnkd.in/p/ekqybUYQ", text: "Participated at a sustainability hackathon→" }
        ]
    },
    {
        date: "2024 – 2027",
        title: "Engineering degree in Networks & Computer Science",
        place: "Télécom SudParis, IP Paris",
        text: "Apprenticeship program, specialization in Network and Intelligent Architecture. Projects include a network diagnostic tool with SNMP/gNMI telemetry and a Django web app.",
        current: true,
    },
    {
        date: "2023 – 2024",
        title: "Product security",
        place: "Ineo Defense",
        text: "I worked on software security hardening: SBOM and CVE analysis, vulnerability management with Dependency Track, and secure design practices for the development teams."
    },
    {
        date: "2022 – 2024",
        title: "DUT Networks & Telecommunications",
        place: "Côte d'Azur University, Sophia Antipolis",
        text: "Two-year intensive program in networks and telecoms. I earned my CCNA 1 & 2 certifications and built a frame-analysis website on a Raspberry Pi for a Thales Alenia Space project."
    }
];

const timeline = document.querySelector("#timeline");

// Build one <li> per step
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

        item.append(date, title, place, text);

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
    timeline.append(item);
});