const contactEmail = document.querySelector("#contact-email");
const copyButton = document.querySelector("#copy-email");

copyButton.addEventListener("click", () => {
    navigator.clipboard.writeText(contactEmail.textContent);
    copyButton.textContent = "copied!";

    setTimeout(() => {
        copyButton.textContent = "copy";
    }, 1500);
});

