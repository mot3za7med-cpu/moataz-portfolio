
// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

const elements = document.querySelectorAll(
    "section, .project-card, .skill"
);

elements.forEach(element => {
    element.classList.add("hidden");
    observer.observe(element);
});
