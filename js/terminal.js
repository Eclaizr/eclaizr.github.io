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

/* fake ping: 4 replies, one every 0.5 s */
function ping(target) {
    print("PING " + target + ": 56 data bytes");

    for (let i = 1; i <= 4; i++) {
        setTimeout(() => {
            const time = (Math.random() * 10 + 5).toFixed(1);
            print("64 bytes from " + target + ": icmp_seq=" + i + " ttl=64 time=" + time + " ms");

            if (i === 4) {
                print("4 packets transmitted, 4 received, 0% packet loss");
            }
        }, i * 500);
    }
}

/* answer each command */
function runCommand(command) {
    const parts = command.split(" ");
    const name = parts[0];
    const target = parts[1];

    if (name === "help") {
        print("Available commands: help, whoami, skills, about, projects, ping, contact, clear");
    } else if (name === "whoami") {
        print("Claire, apprentice network engineer.");
    } else if (name === "skills") {
        print("routing     BGP, OSPF\nswitching   VLAN, STP\nsecurity    firewall, VPN\nscripting   Python");
    } else if (name === "about") {
        print("Opening about-me.txt...");
        openWindow("window-me");
    } else if (name === "projects") {
        print("Opening projects.txt...");
        openWindow("window-projects");
    } else if (name === "ping") {
        ping(target || "8.8.8.8");
    } else if (name === "clear") {
        terminalOutput.innerHTML = "";
    } else if (name === "contact") {
        print("Opening contact.txt...");
        openWindow("window-contact");
    } else if (name !== "") {
        print("Command not found: " + name + ". Type help.");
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