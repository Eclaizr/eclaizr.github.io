// Steps of my journey, most recent first
const journey = [
    {
        date: "2024 – now",
        title: "Network engineering apprenticeship",
        place: "Telecom SudParis × Orange Innovation",
        text: "TO FILL",
        current: true
    },
    {
        date: "20XX – 2024",
        title: "BUT Networks & Telecoms",
        place: "IUT ...",
        text: "TO FILL"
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
    timeline.append(item);
});