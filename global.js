"use strict";

(() => {
    const prefersReducedMotion = () =>
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initHeader = (header) => {
        if (!header) return;

        let ticking = false;

        const updateHeader = () => {
            const isMobile =
                window.matchMedia &&
                window.matchMedia("(max-width: 768px)").matches;
            const threshold = isMobile ? 24 : 80;

            header.classList.toggle(
                "minimized",
                window.scrollY > threshold
            );
            ticking = false;
        };

        const requestUpdate = () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(updateHeader);
        };

        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate, { passive: true });
        updateHeader();
    };

    const initMobileNavigation = (header) => {
        if (!header) return;

        const toggle = header.querySelector(".header-toggle");
        const menu = header.querySelector(".nav-menu");
        if (!toggle || !menu) return;

        if (!menu.id) menu.id = "primary-navigation";
        toggle.setAttribute("aria-controls", menu.id);

        const closeMenu = (restoreFocus) => {
            header.classList.remove("expanded");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Open navigation menu");
            if (restoreFocus) toggle.focus();
        };

        toggle.setAttribute(
            "aria-expanded",
            String(header.classList.contains("expanded"))
        );

        toggle.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = header.classList.toggle("expanded");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        menu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => closeMenu(false));
        });

        document.addEventListener("click", (event) => {
            if (
                header.classList.contains("expanded") &&
                !header.contains(event.target)
            ) {
                closeMenu(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && header.classList.contains("expanded")) {
                closeMenu(true);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) closeMenu(false);
        }, { passive: true });
    };

    const initActiveNavigation = (header) => {
        if (!header) return;

        const currentPage = (
            window.location.pathname.split("/").pop() || "index.html"
        ).toLowerCase();

        header.querySelectorAll(".nav-menu a").forEach((link) => {
            const linkURL = new URL(link.href, window.location.href);
            const linkPage = (
                linkURL.pathname.split("/").pop() || "index.html"
            ).toLowerCase();
            const isCurrentPage = linkPage === currentPage && !linkURL.hash;

            link.classList.toggle("active", isCurrentPage);
            if (isCurrentPage) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const initSmoothScrolling = (header) => {
        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener("click", (event) => {
                const href = link.getAttribute("href");
                if (!href || href === "#") return;

                const target = document.getElementById(href.slice(1));
                if (!target) return;

                event.preventDefault();
                const top =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    (header ? header.offsetHeight : 0);

                window.scrollTo({
                    top: Math.max(0, top),
                    behavior: prefersReducedMotion() ? "auto" : "smooth"
                });

                if (target.hasAttribute("tabindex")) {
                    target.focus({ preventScroll: true });
                }

                if (window.history && window.history.pushState) {
                    window.history.pushState(null, "", href);
                }
            });
        });
    };

    const initCurrentYear = () => {
        const year = String(new Date().getFullYear());
        document
            .querySelectorAll(".current-year, [data-current-year], #current-year")
            .forEach((element) => {
                element.textContent = year;
            });
    };

    const initBackToTop = () => {
        document
            .querySelectorAll(".back-to-top, .scroll-top")
            .forEach((button) => {
                const visibleClass = button.classList.contains("scroll-top")
                    ? "is-visible"
                    : "visible";

                const updateVisibility = () => {
                    const isVisible = window.scrollY > 500;
                    button.classList.toggle(visibleClass, isVisible);
                    button.setAttribute("aria-hidden", String(!isVisible));
                };

                window.addEventListener("scroll", updateVisibility, {
                    passive: true
                });
                updateVisibility();

                button.addEventListener("click", () => {
                    window.scrollTo({
                        top: 0,
                        behavior: prefersReducedMotion() ? "auto" : "smooth"
                    });
                });
            });
    };

    const initImageLoading = () => {
        document.querySelectorAll("img").forEach((image) => {
            if (!image.hasAttribute("loading")) {
                const imageTop = image.getBoundingClientRect().top;
                if (imageTop > window.innerHeight) image.loading = "lazy";
            }

            if (!image.hasAttribute("decoding")) {
                image.decoding = "async";
            }
        });
    };

    document.addEventListener(
        "error",
        (event) => {
            const image = event.target;
            if (!(image instanceof HTMLImageElement)) return;
            if (image.dataset.loadErrorHandled === "true") return;

            image.dataset.loadErrorHandled = "true";
            image.classList.add("image-load-error");
        },
        true
    );

    document.addEventListener("DOMContentLoaded", () => {
        const header = document.querySelector(".header");

        initHeader(header);
        initMobileNavigation(header);
        initActiveNavigation(header);
        initSmoothScrolling(header);
        initCurrentYear();
        initBackToTop();
        initImageLoading();
    });
})();
