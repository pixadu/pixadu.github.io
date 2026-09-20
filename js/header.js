// ==========================
// MOBILE MENU
// ==========================
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const menuOverlay = document.querySelector(".overlay");

function openMenu() {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

menuBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", closeMenu);
});


// ==========================
// iOS SILKY SLIDING GLASS NAV
// ==========================
const navLinks = document.querySelector(".nav-links");

if (navLinks) {
    const desktopNavLinks = [...navLinks.querySelectorAll("a")];
    let glassPill = navLinks.querySelector(".ios-glass-pill");

    if (!glassPill) {
        glassPill = document.createElement("span");
        glassPill.className = "ios-glass-pill";
        glassPill.setAttribute("aria-hidden", "true");
        navLinks.prepend(glassPill);
    }

    let raf = 0;
    let hoveredLink = null;

    function moveGlassPill(link, instant = false) {
        if (!link || window.innerWidth <= 900) return;

        const navRect = navLinks.getBoundingClientRect();
        const rect = link.getBoundingClientRect();

        const x = rect.left - navRect.left;
        const y = rect.top - navRect.top;

        if (instant) {
            glassPill.style.transition = "none";
        } else {
            glassPill.style.transition =
                "transform .42s cubic-bezier(.25,.8,.25,1)," +
                "width .42s cubic-bezier(.25,.8,.25,1)," +
                "height .42s cubic-bezier(.25,.8,.25,1)," +
                "opacity .18s ease";
        }

        // All three geometry values are committed together so the glass
        // surface glides and morphs as one object instead of jumping.
        glassPill.style.width = `${rect.width}px`;
        glassPill.style.height = `${rect.height}px`;
        glassPill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        glassPill.style.opacity = "1";

        if (instant) {
            void glassPill.offsetWidth;
            glassPill.style.removeProperty("transition");
        }
    }

    function activeLink() {
        const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
        return desktopNavLinks.find(a =>
            a.classList.contains("active") ||
            ((a.getAttribute("href") || "").split("#")[0].split("/").pop().toLowerCase() === page)
        ) || desktopNavLinks[0];
    }

    requestAnimationFrame(() => moveGlassPill(activeLink(), true));

    desktopNavLinks.forEach(link => {
        link.addEventListener("mouseenter", () => {
            hoveredLink = link;
            moveGlassPill(link);
        }, {passive:true});

        link.addEventListener("focus", () => moveGlassPill(link));

        link.addEventListener("click", event => {
            const href = link.getAttribute("href");
            if (!href || href === "#" || href.startsWith("#")) return;

            const url = new URL(href, location.href);
            if (url.origin === location.origin && url.pathname !== location.pathname) {
                // Move immediately; don't add a visible navigation pause.
                moveGlassPill(link);
            }
        });
    });

    let leaveTimer = 0;

    navLinks.addEventListener("mouseleave", () => {
        clearTimeout(leaveTimer);
        leaveTimer = setTimeout(() => {
            hoveredLink = null;
            moveGlassPill(activeLink());
        }, 55);
    });

    window.addEventListener("resize", () => {
        requestAnimationFrame(() => moveGlassPill(hoveredLink || activeLink(), true));
    }, {passive:true});
}


window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMenu();
    }
});
