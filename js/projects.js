const projectFiles = document.querySelector("#project-files");
const projectsPath = document.querySelector("#projects-path");
const projectsBack = document.querySelector("#projects-back");
const projectDescription = document.querySelector("#project-description");
const viewerTitle = document.querySelector("#viewer-title");
const viewerImage = document.querySelector("#viewer-image");
const viewerCaption = document.querySelector("#viewer-caption");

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

    /* link to the project website */
    if (project.link) {
        const link = document.createElement("a");
        link.href = project.link;
        link.textContent = project.linkText || "Visit the project website →";
        link.target = "_blank";
        link.rel = "noopener";
        projectDescription.append(link);
    }

    projectDescription.hidden = false;

    /* each image is an object: { file, caption } */
    project.images.forEach((image) => {
        const src = "img/projects/" + project.name + "/" + image.file;
        const item = createItem(src, image.file, () => {
            openImage(src, image.file, image.caption);
        });
        item.classList.add("image");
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

projectsBack.addEventListener("click", showRoot);
showRoot();