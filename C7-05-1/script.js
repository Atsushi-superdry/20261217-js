const parallaxEl = document.querySelector("#parallax");
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    parallaxEl.style.backgroundPositionY = `${scrollY * 0.5}px`;
});