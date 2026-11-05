const projectFiles = document.querySelector("#project-files");
const projectsPath = document.querySelector("#projects-path");
const projectsBack = document.querySelector("#projects-back");
const projectDescription = document.querySelector("#project-description");
const viewerTitle = document.querySelector("#viewer-title");
const viewerImage = document.querySelector("#viewer-image");

const projects = [
    {
        name: "vlan-segmentation",
        description: "Split the network into VLANs by usage, with firewall rules between zones.",
        images: ["topology.png", "config.png"]
    },
    {
        name: "homelab",
        description: "A small lab at home to test things before production.",
        images: ["rack.png"]
    }
];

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

function showRoot() {
    projectFiles.innerHTML = "";
    projectDescription.hidden = true;
    projectsBack.disabled = true;
    projectsPath.textContent = "C:\\desktop\\projects\\";

    projects.forEach((project) => {
        createItem("img/projects.png", project.name, () => showProject(project));
    });
}

function showProject(project) {
    projectFiles.innerHTML = "";
    projectsBack.disabled = false;
    projectsPath.textContent = "C:\\desktop\\projects\\" + project.name + "\\";

    projectDescription.textContent = project.description;
    projectDescription.hidden = false;

    project.images.forEach((file) => {
        const src = "img/projects/" + project.name + "/" + file;
        const item = createItem(src, file, () => {
            openImage(src, file);
        });
        item.classList.add("image");
    });
}

function openImage(src, file) {
    viewerImage.src = src;
    viewerImage.alt = file;
    viewerTitle.textContent = file;
    openWindow("window-viewer");
}

projectsBack.addEventListener("click", showRoot);
showRoot();