// DARK MODE
const toggle = document.getElementById("toggle");

toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// TYPING EFFECT
const text = "Future Consultant | Marketing and Finance ";
let i = 0;

function typing() {
    if (i < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 50);
    }
}
typing();

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));