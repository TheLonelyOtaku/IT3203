/* navigation menu toggles for mobile. a dropdown menu */
const siteNav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const mobileNav = window.matchMedia("(max-width: 735px)");
function updateNavMode() {
    const isMobile = mobileNav.matches;
    siteNav.classList.toggle("is-collapsible", isMobile);
    if (!isMobile) {
        siteNav.classList.remove("is-open");
    }
    navToggle.setAttribute("aria-expanded", String(siteNav.classList.contains("is-open")));
}
navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});
mobileNav.addEventListener("change", updateNavMode);
updateNavMode();