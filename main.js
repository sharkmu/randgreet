greetingInput = document.querySelector("input");

window.onload = randomGreeting();

async function randomGreeting() {
    const response = await fetch("greetings.json");
    const data = await response.json();

    const greetings = data.greetings;
    const rIndex = Math.floor(Math.random() * greetings.length);
    const rGreeting = greetings[rIndex];

    greetingInput.value = rGreeting;
}