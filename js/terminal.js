const terminalOutput = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalScreen = terminalOutput.parentElement;

/* print one line and scroll to the bottom */
function print(text) {
    const line = document.createElement("p");
    line.textContent = text;
    terminalOutput.appendChild(line);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
}

/* answer each command */
function runCommand(command) {
    if (command === "help") {
        print("Available commands: help, whoami, skills, about, projects, clear");
    } else if (command === "whoami") {
        print("Claire, apprentice network engineer.");
    } else if (command === "skills") {
        print("routing     BGP, OSPF\nswitching   VLAN, STP\nsecurity    firewall, VPN\nscripting   Python");
    } else if (command === "about") {
        print("Opening about-me.txt...");
        openWindow("window-me");
    } else if (command === "projects") {
        print("Opening projects.txt...");
        openWindow("window-projects");
    } else if (command === "clear") {
        terminalOutput.innerHTML = "";
    } else if (command !== "") {
        print("Command not found: " + command + ". Type help.");
    }
}

/* run a command when Enter is pressed */
terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const command = terminalInput.value.trim();
    print("claire@portfolio:~$ " + command);
    runCommand(command);
    terminalInput.value = "";
});

/* clicking anywhere in the terminal focuses the input */
terminalScreen.addEventListener("click", () => {
    terminalInput.focus();
});

/* welcome message */
print("Welcome! Type help to see the commands.");