const projectFiles = document.querySelector("#project-files");
const projectsPath = document.querySelector("#projects-path");
const projectsBack = document.querySelector("#projects-back");
const projectDescription = document.querySelector("#project-description");
const viewerTitle = document.querySelector("#viewer-title");
const viewerImage = document.querySelector("#viewer-image");
const viewerCaption = document.querySelector("#viewer-caption");

/* small pixel icons for link files, drawn in SVG */
const linkIcons = {
    video: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'><rect x='1' y='3' width='14' height='10' fill='%234b3327'/><rect x='2' y='4' width='12' height='8' fill='%232b2441'/><rect x='6' y='5' width='1' height='6' fill='%238fd16a'/><rect x='7' y='6' width='1' height='4' fill='%238fd16a'/><rect x='8' y='7' width='1' height='2' fill='%238fd16a'/></svg>",
    pdf: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'><rect x='3' y='1' width='10' height='14' fill='%234b3327'/><rect x='4' y='2' width='8' height='12' fill='%23fff7ec'/><rect x='5' y='4' width='6' height='1' fill='%23c8a084'/><rect x='5' y='6' width='6' height='1' fill='%23c8a084'/><rect x='4' y='9' width='8' height='3' fill='%23e48a86'/></svg>",
    web: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'><rect x='1' y='2' width='14' height='12' fill='%234b3327'/><rect x='2' y='3' width='12' height='2' fill='%23a8c98a'/><rect x='2' y='5' width='12' height='8' fill='%23fff7ec'/><rect x='4' y='7' width='8' height='1' fill='%23c8a084'/><rect x='4' y='9' width='5' height='1' fill='%23c8a084'/></svg>"
};

/* my projects: "name" must match the folder in img/projects/ */
const projects = [
    {
        name: "ims-5g",
        description: "At Orange Innovation, I deployed an IMS architecture for a 5G network and automated its deployment on k3s clusters, applying security best practices along the way.",
        tools: "5G, IMS, Kubernetes, k3s",
        images: [
            { file: "architecture.png" }
        ]
    },
    {
        name: "chameleon-robot",
        description: "High school project for my baccalaureate exam: a robot chameleon that changes color to match the surface it stands on, detects movement and measures temperature.\n\nWhat I learned: C++ basics on Arduino, programming sensors (color, motion, temperature), 3D design with Tinkercad and 3D printing, building a website with WordPress, and teamwork.",
        tools: "Arduino, C++, Tinkercad, 3D printing, WordPress",
        link: "https://robotcameleonarduino.wordpress.com/",
        images: [
            {
                file: "functional-diagram.png",
                caption: "Functional diagram: how the robot changes color\n• Floor color → TCS230 color sensor detects it, an RGB LED reproduces it\n• Movement → HC-SR501 PIR sensor detects infrared, the RGB LED reacts\n• Temperature → DS18B20 sensor measures it, the RGB LED shows a matching color\n• Chosen action → TSOP38238 infrared receiver picks up the remote control"
            },
            {
                file: "tinkercad.png",
                caption: "3D model of the robot in Tinkercad"
            }
        ]
    },
    {
        name: "thales-sniffer",
        description: "Student project in partnership with Thales Alenia Space, during the first year of my Bachelor's degree (BUT) in Networks and Telecommunications. In a team of three, we built a system that receives a raw binary file, decodes and analyzes its frames, and displays the sorted data on a dynamic website, all running on a Raspberry Pi 3.\n\nMy part:\n▪ Python code to parse the frames and filter their data\n▪ Setting up an Apache2 web server and phpMyAdmin on the Raspberry Pi\n▪ Designing the database, linking it to the Python code, and writing SQL queries to display the results of a selected test\n▪ Project management: Gantt planning, task sharing and risk management",
        tools: "Python, SQL, MySQL, phpMyAdmin, Apache2, Raspberry Pi",
        link: "pdf/SAE24_Rapport.pdf",
        linkText: "Read the project report →",
        images: [
            { file: "home.png", caption: "Home page of the website" },
            { file: "test-selection.png", caption: "Decoded frames displayed on the website" },
            { file: "results.png", caption: "Results of a selected test" }
        ]
    },
    {
        name: "cat-website",
        description: "One of my first websites, built in pairs during the first year of my Bachelor's degree (BUT) in Networks and Telecommunications, on a topic me and my colleague both love: cats.\n\nWhat I learned:\n▪ Structuring pages in HTML5\n▪ Styling and layout with CSS3\n▪ Checking our code with the W3C validator",
        tools: "HTML5, CSS3, W3C Validator",
        link: "https://eclaizr.github.io/catmosphere-project-BUT2023/Accueil.html",
        linkText: "Visit the website →",
    },
    {
        name: "enterprise-network",
        description: "First-year project of my Bachelor's degree (BUT) in Networks and Telecommunications: designing the network of a small company, split into three zones.\n\n▪ Internal zone: sensitive resources (file servers, databases), protected by the firewall\n▪ DMZ: servers reachable from the Internet, such as the web and mail servers\n▪ External zone: the Internet side, filtered to block unwanted traffic\n\nWhat I configured:\n▪ Cisco switches and routers\n▪ A firewall with a security level for each zone\n▪ VLANs, and DNS, web (HTTP) and DHCP servers\n▪ Static and dynamic NAT, and port forwarding",
        tools: "Cisco Packet Tracer, VLAN, NAT, DHCP, DNS, Firewall",
        links: [
            { url: "https://www.youtube.com/watch?v=9mlfT-jLAU4", name: "demo-video.mp4", type: "video" },
            { url: "pdf/Rapport_SAE21_2B-MARTINROUSSE.pdf", name: "report.pdf", type: "pdf", text: "Read the report →" }
        ],
        images: [
            {
                file: "packet-tracer.png",
                caption: "Network topology\n▪ Zone 1: internal network\n▪ Zone 2: DMZ\n▪ Zone 3: external network\n▪ VLAN 1 in blue, VLAN 2 in pink, VLAN 3 in green"
            }
        ]
    },
    {
        name: "infography-careers",
        description: "First-year project of my Bachelor's degree (BUT) in Networks and Telecommunications: presenting a networking job through an infographic.\n\nWe first made an infographic about the pentester job, based on a video by Orange Cyberdefense. Then we practiced interviews, used our professional network to reach an electronic security engineer through one of our teachers, interviewed him, and turned his answers into a second infographic.\n\nWhat I learned:\n▪ Building my professional network and reaching out to professionals\n▪ Preparing an interview and choosing the most relevant questions\n▪ Planning the project to deliver on time\n▪ Designing a clear infographic without overloading it",
        tools: "Interviewing, Infographic design, Project planning",
        images: [
            { file: "pentester.png", caption: "Infographic: the pentester job (in French)" },
            { file: "security-engineer.png", caption: "Infographic: the electronic security engineer, based on our interview (in French)" }
        ]
    },
    {
        name: "diagnostic-tool",
        description: "Team project at Telecom SudParis: a web app that connects to Cisco routers, so that people without networking skills can run diagnostics (no Internet access, DNS issue…) and get results explained in plain language.\n\nMy part:\n▪ Telemetry: collecting router data with Telegraf and SNMP, and displaying it in the app\n▪ Security diagnostic: nmap scan, stored results and recommendations\n▪ Fixes on the BGP and interface diagnostics, and code refactoring",
        tools: "Telegraf, SNMP, nmap, Python, Django, Cisco, Docker, PostgreSQL",
        links: [
            { url: "https://github.com/Eclaizr/Projet-Python-TSP", type: "web", text: "View the code on GitHub →" },
            { url: "pdf/CahierDeRecettes.pdf", type: "pdf", text: "\n Read the test plan (in French) →" }
        ],
        images: [
            { file: "home.png", caption: "Home page of DiagnosticTool" },
            { file: "decision-test-tree.jpg", caption: "Decision test tree used in the app" }
        ]
    },
    {
        name: "space-exploration-database",
        description: "Pair project during my first year at Telecom SudParis: a Laravel web app to manage space agencies, missions, astronauts and celestial objects, in a mix of reality and fiction.\n\n▪ Login with three roles (manager, astronaut, researcher), each with its own pages\n▪ A MySQL database with many linked tables and SQL views (missions per agency, explored objects, habitable planets…)\n▪ Forms to add, edit and delete astronauts, experiments and discoveries\n",
        tools: "Laravel, PHP, MySQL, SQL, Tailwind CSS",
        links: [
            { url: "img/projects/space-exploration-database/home-animation.mp4", name: "home-animation.mp4", type: "video" },
            { url: "https://github.com/Eclaizr/space-exploration", type: "web", text: "View the code on GitHub →" }
        ],
        images: [
            { file: "space-explo-home.png", caption: "Home page of the app" },
            { file: "searcher-view.png", caption: "Researcher dashboard: explored objects and habitable planets" },
            { file: "view1.png"},
            { file: "view2.png"},
            { file: "view3.png"},
            { file: "view4.png"}
        ]
    },
    {
        name: "ran-slicing",
        description: "Team project for the software-defined mobile networks course at Telecom SudParis: bringing slicing to the radio access network (RAN) of a 5G network. Our 5G core (NexSlice) already split traffic into slices, but the radio side still shared its resources statically.\n\n▪ State of the art on RAN slicing (3GPP, O-RAN)\n▪ Two solutions deployed on Kubernetes (k3s): UERANSIM to simulate users, and ORANSlice to allocate radio resources (PRBs) to each slice\n▪ Three slices with different needs: eMBB (high throughput), URLLC (low latency) and mMTC (many connected devices)\n▪ Test scripts with iperf3 to measure the throughput of each slice\n",
        tools: "5G, O-RAN, ORANSlice, UERANSIM, Kubernetes, k3s, iperf3, Bash",
        links: [
            { url: "img/projects/ran-slicing-study-project/demo.mp4", name: "demo.mp4", type: "video" },
            { url: "https://github.com/RubenPL0/Sujet_5_RAN-Int-gration_Ran-Slicing", type: "web", text: "View the project on GitHub →" }
        ],
        images: []
    },
    {
        name: "budgeometre",
        description: "Budgeomètre, a personal budget app: track and sort your expenses and income, see your finances in interactive charts, set saving goals and browse monthly archives.\n\n▪ Microservices architecture: a gateway, one service to read data and another to write it, with a PostgreSQL database\n▪ Deployed with Docker Compose and on Kubernetes, with autoscaling (HPA), an ingress and network policies\n▪ Also available as a Windows app\n",
        tools: "Python, Flask, PostgreSQL, Docker, Kubernetes, Chart.js",
        links: [
            { url: "https://github.com/Eclaizr/Budgeometre", type: "web", text: "View the code on GitHub →" },
            { url: "https://github.com/Eclaizr/Budgeometre/releases/tag/v1.0.0", type: "web", text: "Download for Windows →" }
        ],
        images: [
            { file: "home.png", caption: "Home page: balance, income, expenses and savings of the month" },
            { file: "dashboard.png", caption: "Dashboard with charts, by month, quarter or year" },
            { file: "planner.png", caption: "Planner: planned expenses and subscriptions in a calendar" },
            { file: "savings-goals.png", caption: "Savings goals and their progress" },
            { file: "home-after-saving.png", caption: "Home page after putting money aside for a goal" }
        ]
    },
];

/* create one folder or file in the explorer */
function createItem(iconSrc, label, onClick) {
    const item = document.createElement("button");
    item.className = "file";

    const icon = document.createElement("img");
    icon.src = iconSrc;
    icon.alt = "";

    const name = document.createElement("span");
    name.textContent = label;

    item.append(icon, name);
    item.addEventListener("click", onClick);
    projectFiles.appendChild(item);
    return item;
}

/* show the list of project folders */
function showRoot() {
    projectFiles.innerHTML = "";
    projectDescription.hidden = true;
    projectsBack.disabled = true;
    projectsPath.textContent = "C:\\desktop\\projects\\";

    projects.forEach((project) => {
        createItem("img/closed_folder.png", project.name, () => showProject(project));
    });
}

/* show the content of one project */
function showProject(project) {
    projectFiles.innerHTML = "";
    projectsBack.disabled = false;
    projectsPath.textContent = "C:\\desktop\\projects\\" + project.name + "\\";

    /* all links: a list, or a single link for older projects */
    const links = project.links || (project.link ? [{ url: project.link, type: "web", text: project.linkText }] : []);
    const videoLinks = links.filter((item) => item.type === "video");
    const textLinks = links.filter((item) => item.type !== "video");

    /* description text */
    projectDescription.innerHTML = "";
    const text = document.createElement("p");
    text.textContent = project.description;
    projectDescription.append(text);

    /* tools as small labels */
    if (project.tools) {
        const tools = document.createElement("ul");
        tools.className = "tags";
        project.tools.split(", ").forEach((tool) => {
            const label = document.createElement("li");
            label.textContent = tool;
            tools.append(label);
        });
        projectDescription.append(tools);
    }

    /* websites and pdf: text links in the readme */
    textLinks.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.text || "Visit the project website →";
        link.target = "_blank";
        link.rel = "noopener";
        projectDescription.append(link);
    });

    projectDescription.hidden = false;

    /* each image is an object: { file, caption } */
    project.images.forEach((image) => {
        const src = "img/projects/" + project.name + "/" + image.file;
        const item = createItem(src, image.file, () => {
            openImage(src, image.file, image.caption);
        });
        item.classList.add("image");
    });

    /* videos: files in the explorer */
    videoLinks.forEach((item) => {
        createItem(linkIcons.video, item.name, () => {
            window.open(item.url, "_blank", "noopener");
        });
    });
}

/* open an image in the viewer window, with its caption if it has one */
function openImage(src, file, caption) {
    viewerImage.parentElement.classList.remove("zoomed");
    viewerImage.src = src;
    viewerImage.alt = file;
    viewerTitle.textContent = file;
    viewerCaption.textContent = caption || "";
    viewerCaption.hidden = !caption;
    openWindow("window-viewer");
}

/* click on the image to zoom in where you clicked, click again to zoom out */
viewerImage.addEventListener("click", (event) => {
    const viewer = viewerImage.parentElement;

    /* where was the click, from 0 to 1, inside the image? */
    const rect = viewerImage.getBoundingClientRect();
    const ratioX = (event.clientX - rect.left) / rect.width;
    const ratioY = (event.clientY - rect.top) / rect.height;

    viewer.classList.toggle("zoomed");

    /* center the zoomed view on the clicked point */
    if (viewer.classList.contains("zoomed")) {
        viewer.scrollLeft = ratioX * viewer.scrollWidth - viewer.clientWidth / 2;
        viewer.scrollTop = ratioY * viewer.scrollHeight - viewer.clientHeight / 2;
    }
});

/* closing the projects window brings it back to the root folder */
const projectsWindow = document.querySelector("#window-projects");
const projectsClose = projectsWindow.querySelector(".close-button");

projectsClose.addEventListener("click", () => {
    projectsWindow.addEventListener("animationend", showRoot, { once: true });
});

projectsBack.addEventListener("click", showRoot);
showRoot();