const projectFiles = document.querySelector("#project-files");
const projectsPath = document.querySelector("#projects-path");
const projectsBack = document.querySelector("#projects-back");
const projectDescription = document.querySelector("#project-description");
const viewerTitle = document.querySelector("#viewer-title");
const viewerImage = document.querySelector("#viewer-image");

/* my projects: "name" must match the folder in img/projects/ */
const projects = [
    {
        name: "ims-5g",
        description: "At Orange Innovation, I deployed an IMS architecture for a 5G network and automated its deployment on k3s clusters, applying security best practices along the way.",
        tools: "5G, IMS, Kubernetes, k3s",
        images: ["architecture.png"]
    },
    {
        name: "portfolio",
        description: "This website! A cozy pixel desktop coded from scratch, with draggable windows, a taskbar, a working terminal and this file explorer.",
        tools: "HTML, CSS, JavaScript, Git",
        images: ["desktop.png"]
    }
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

    projectDescription.textContent = project.description;
    if (project.tools) {
        projectDescription.textContent += "\n\nTools: " + project.tools;
    }
    projectDescription.hidden = false;

    project.images.forEach((file) => {
        const src = "img/projects/" + project.name + "/" + file;
        const item = createItem(src, file, () => {
            openImage(src, file);
        });
        item.classList.add("image");
    });
}

/* open an image in the viewer window */
function openImage(src, file) {
    viewerImage.src = src;
    viewerImage.alt = file;
    viewerTitle.textContent = file;
    openWindow("window-viewer");
}

projectsBack.addEventListener("click", showRoot);
showRoot();