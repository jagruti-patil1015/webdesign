// Smooth scroll
document.getElementById("openBtn").onclick = () => {
document.getElementById("postcardSection").scrollIntoView();
};

// Flip postcard
document.getElementById("cardInner").onclick = () => {
document.getElementById("cardInner").classList.toggle("flip");
};
// Cinematic Scroll Reveal
const polaroids = document.querySelectorAll(".polaroid");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.3
});

polaroids.forEach(card => {
    observer.observe(card);
});



// Popup
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

document.querySelectorAll(".polaroid").forEach(card => {
card.addEventListener("click", () => {
popup.style.display = "flex";
popupText.textContent = card.dataset.caption;
});
});

document.getElementById("closePopup").onclick = () => {
popup.style.display = "none";
};

// MUSIC AUTO FADE IN
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

window.addEventListener("click", () => {
if (music.paused) {
music.volume = 0;
music.play();
let fade = setInterval(() => {
if (music.volume < 0.5) {
music.volume += 0.05;
} else {
clearInterval(fade);
}
}, 200);
}
}, { once: true });

musicBtn.onclick = () => {
if (music.paused) music.play();
else music.pause();
};

// FLOATING HEARTS
const container = document.querySelector(".hearts-container");

setInterval(() => {
const heart = document.createElement("div");
heart.innerHTML = "❤️";
heart.style.position = "absolute";
heart.style.left = Math.random() * 100 + "vw";
heart.style.fontSize = Math.random() * 20 + 10 + "px";
heart.style.animation = "floatUp 6s linear forwards";

container.appendChild(heart);

setTimeout(() => {
heart.remove();
}, 6000);

}, 800);

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
0% { transform: translateY(100vh); opacity: 1; }
100% { transform: translateY(-10vh); opacity: 0; }
}
`;
document.head.appendChild(style);
