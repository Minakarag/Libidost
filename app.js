const adjectives = [
    "Velvet", "Midnight", "Golden",
    "Silent", "Cosmic", "Mystic",
    "Dreamy", "Neon", "Hidden"
];

const names = [
    "Fox", "Moon", "Star",
    "Cat", "Cloud", "Wolf",
    "Rose", "Panda", "Raven"
];

let selectedAvatar = "🦊";
let username = "";
let position = { x: 0, y: 0 };

const welcome = document.getElementById("welcome");
const lounge = document.getElementById("lounge");
const room = document.getElementById("room");
const player = document.getElementById("player");
const activity = document.getElementById("activity");

function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function generateUsername() {
    const number = Math.floor(Math.random() * 900) + 100;

    return randomItem(adjectives) +
           randomItem(names) +
           number;
}

document.querySelectorAll(".avatar").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".avatar").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedAvatar = button.dataset.avatar;
    });
});

function updatePosition() {
    const maxX = Math.max(0, room.clientWidth - player.offsetWidth);
    const maxY = Math.max(0, room.clientHeight - player.offsetHeight);

    position.x = Math.max(0, Math.min(position.x, maxX));
    position.y = Math.max(0, Math.min(position.y, maxY));

    player.style.left = position.x + "px";
    player.style.top = position.y + "px";
}

document.getElementById("enter-button")
    .addEventListener("click", () => {

        username = generateUsername();

        document.getElementById("identity").textContent =
            "Your temporary identity: " + username;

        player.textContent = selectedAvatar;

        welcome.hidden = true;
        lounge.hidden = false;

        position.x = (room.clientWidth - player.offsetWidth) / 2;
        position.y = (room.clientHeight - player.offsetHeight) / 2;

        updatePosition();

        activity.textContent =
            "Welcome to the lounge, " + username + "!";
    });

document.addEventListener("keydown", event => {
    if (lounge.hidden) return;

    const speed = 15;

    switch (event.key) {
        case "ArrowUp":
            position.y -= speed;
            break;

        case "ArrowDown":
            position.y += speed;
            break;

        case "ArrowLeft":
            position.x -= speed;
            break;

        case "ArrowRight":
            position.x += speed;
            break;

        default:
            return;
    }

    event.preventDefault();
    updatePosition();
});

document.getElementById("gift-button")
    .addEventListener("click", () => {

        const recipient = randomItem([
            "MoonBear",
            "VelvetRabbit"
        ]);

        activity.textContent =
            username + " sent a virtual drink to " +
            recipient + "! (Simulation)";
    });

document.getElementById("exit-button")
    .addEventListener("click", () => {

        username = "";
        activity.textContent = "";

        lounge.hidden = true;
        welcome.hidden = false;
    });

window.addEventListener("resize", () => {
    if (!lounge.hidden) {
        updatePosition();
    }
});
